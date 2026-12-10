import 'server-only'
import { randomUUID } from 'node:crypto'
import sharp from 'sharp'
import { parseApiId } from '@/lib/api-id'
import { currentUserId } from '@/lib/current-user'
import { genId } from '@/lib/id'
import { prisma } from '@/lib/prisma'
import { createSceneReferenceSelection, getSelectedSceneReferenceUrls } from '@/lib/scene-reference-selection'
import { apiError, apiResponse } from '@/lib/utils'
import { markReferenceDependentsStaleInTransaction } from './content-lineage'
import { saveLocalMediaBytes, deleteLocalMediaWithinSubdirectory } from './local-media'
import { lockCurrentReferenceInTransaction, StaleReferenceMutationError } from './reference-persistence-guard'

const limit = 10 * 1024 * 1024
const formats = new Map([['image/jpeg', 'jpeg'], ['image/png', 'png'], ['image/webp', 'webp']])
type Kind = 'character' | 'scene'

function candidates(raw: string | null): string[] {
    try {
        const list: unknown = JSON.parse(raw ?? '[]')
        return Array.isArray(list) ? list.filter((url): url is string => typeof url === 'string') : []
    } catch {
        return []
    }
}

export async function uploadLocalReference(req: Request, kind: Kind, rawId: string) {
    const id = parseApiId(rawId)
    const version = req.headers.get('x-reference-version')
    if (id === null || version === null || !/^\d{1,10}$/.test(version)) return apiError('参考图版本或 ID 无效')
    const format = formats.get(req.headers.get('content-type') ?? '')
    if (!format || !req.body) return apiError('参考图仅支持 JPG、PNG、WebP', 415)
    if (Number(req.headers.get('content-length')) > limit) return apiError('参考图不能超过 10MB', 413)
    const userId = currentUserId(req)
    const where = { id, deletedAt: null }
    const select = { projectId: true, operationVersion: true }
    const target = kind === 'character' ? await prisma.character.findFirst({ where, select }) : await prisma.scene.findFirst({ where, select })
    if (!target || !(await prisma.project.findFirst({ where: { id: target.projectId, userId, deletedAt: null }, select: { id: true } }))) return apiError('项目或参考对象不存在', 404)
    if (target.operationVersion !== Number(version)) return apiError('参考图已变化，请刷新后重试', 409)

    const reader = req.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    try {
        while (true) {
            const { done, value } = await reader.read()
            if (done) break
            size += value.byteLength
            if (size > limit) {
                await reader.cancel()
                return apiError('参考图不能超过 10MB', 413)
            }
            chunks.push(value)
        }
    } catch {
        return apiError('图片上传中断')
    } finally {
        reader.releaseLock()
    }
    let bytes: Buffer
    try {
        const image = sharp(Buffer.concat(chunks), { limitInputPixels: 40_000_000, failOn: 'warning' })
        const meta = await image.metadata()
        if (meta.format !== format || (meta.pages ?? 1) !== 1) return apiError('图片实际内容与文件格式不一致。')
        // Decode and re-encode; discard EXIF/location data and trailing payloads.
        bytes = await image.rotate().webp({ quality: 93 }).toBuffer()
    } catch {
        return apiError('无法读取图片，请重新选择文件')
    }
    const subdir = `references/${target.projectId}/${kind}/${id}`
    const url = await saveLocalMediaBytes(bytes, subdir, `${randomUUID()}.webp`)
    try {
        await prisma.$transaction(async tx => {
            const source = { type: kind, id, ...target }
            await lockCurrentReferenceInTransaction(tx, source)
            if (!(await tx.project.findFirst({ where: { id: target.projectId, userId, deletedAt: null } }))) throw new StaleReferenceMutationError()
            const row = kind === 'character' ? await tx.character.findUniqueOrThrow({ where: { id } }) : await tx.scene.findUniqueOrThrow({ where: { id } })
            const previous = kind === 'scene' ? getSelectedSceneReferenceUrls(row.referenceAssets, row.referenceImageUrl) : []
            const kept = [...new Set([url, row.referenceImageUrl, ...previous, ...candidates(row.referenceCandidates)].filter(Boolean))].slice(0, 8)
            const data = { referenceImageUrl: url, referenceCandidates: JSON.stringify(kept), sourceVersion: { increment: 1 }, operationVersion: { increment: 1 } }
            if (kind === 'character') {
                await tx.character.update({ where: { id }, data })
                await tx.characterReferenceAsset.updateMany({ where: { characterId: id, role: 'full_body', stateKey: null, status: 'selected', deletedAt: null }, data: { status: 'candidate' } })
                await tx.characterReferenceAsset.create({ data: { id: genId(), characterId: id, role: 'full_body', url, status: 'selected', provider: 'upload', sourceVersion: row.sourceVersion + 1 } })
            } else {
                await tx.scene.update({ where: { id }, data: { ...data, referenceAssets: createSceneReferenceSelection([url]) } })
            }
            await tx.refImageJob.updateMany({ where: { projectId: target.projectId, targetId: id, targetType: kind, phase: { in: ['queued', 'generating', 'writing_db'] } }, data: { phase: 'cancelled', activeKey: null, leaseOwner: null, leaseExpiresAt: null } })
            await markReferenceDependentsStaleInTransaction(tx, source, '参考图已更新，请重新生成关联素材')
        })
    } catch (error) {
        await deleteLocalMediaWithinSubdirectory(url, subdir)
        if (error instanceof StaleReferenceMutationError) return apiError(error.message, 409)
        throw error
    }
    return apiResponse({ referenceImageUrl: url }, 201)
}
