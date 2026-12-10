import { isLocale } from '@/i18n/config'
import { parseApiId } from '@/lib/api-id'
import { currentUserId } from '@/lib/current-user'
import { prisma } from '@/lib/prisma'
import { apiError, apiResponse } from '@/lib/utils'

/** Correct creation metadata only. Do not translate existing text, cancel jobs or change the machine's model settings. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const id = parseApiId((await params).id)
    if (id === null) return apiError('项目 ID 格式无效')
    const body = await req.json().catch(() => null)
    if (!body || Object.keys(body).length !== 1 || typeof body.contentLanguage !== 'string' || !isLocale(body.contentLanguage)) return apiError('创作语言无效')
    const userId = currentUserId(req)
    return prisma.$transaction(async tx => {
        const project = await tx.project.findFirst({ where: { id, userId, deletedAt: null }, select: { id: true, novelSetup: true } })
        if (!project) return apiError('Project not found', 404)
        let setup: Record<string, unknown>
        try {
            setup = JSON.parse(project.novelSetup ?? '{}')
            if (!setup || typeof setup !== 'object' || Array.isArray(setup)) throw new Error()
        } catch {
            return apiError('项目设定格式无效', 409)
        }
        const contentLanguage = body.contentLanguage
        const fieldSources = setup.fieldSources && typeof setup.fieldSources === 'object' && !Array.isArray(setup.fieldSources) ? setup.fieldSources : {}
        const novelSetup = JSON.stringify({ ...setup, contentLanguage, fieldSources: { ...fieldSources, contentLanguage: 'user' } })
        await tx.project.update({ where: { id }, data: { contentLanguage, novelSetup } })
        return apiResponse({ id, contentLanguage, novelSetup })
    })
}
