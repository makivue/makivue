import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { prisma } from '@/lib/prisma'
import { PATCH } from '@/app/api/projects/[id]/language/route'
import { POST as uploadCharacter } from '@/app/api/characters/[id]/reference/upload/route'
import { POST as uploadScene } from '@/app/api/scenes/[id]/reference/upload/route'
import { readLocalMedia } from './local-media'

let dir: string
beforeEach(async () => {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), 'makivue-creator-sync-'))
    vi.stubEnv('LOCAL_DATA_DIR', dir)
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unexpected network call')))
    await prisma.project.create({ data: { id: 2n, title: 'Fixture', userId: 1n, novel: 'Keep my text', novelSetup: '{"privateNote":"keep"}' } })
})
afterEach(async () => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    await fs.rm(dir, { recursive: true, force: true })
})
const params = (id: string) => ({ params: Promise.resolve({ id }) })
it('corrects language without changing existing content, unrelated settings or source version', async () => {
    const send = (body: unknown) => PATCH(new Request('http://localhost', { method: 'PATCH', body: JSON.stringify(body) }), params('2'))
    const version = (await prisma.project.findUniqueOrThrow({ where: { id: 2n } })).sourceVersion
    expect((await send({ contentLanguage: 'xx' })).status).toBe(400)
    expect((await send({ contentLanguage: 'fr', title: 'ignored' })).status).toBe(400)
    expect((await send({ contentLanguage: 'fr' })).status).toBe(200)
    const project = await prisma.project.findUniqueOrThrow({ where: { id: 2n } })
    expect(project).toMatchObject({ contentLanguage: 'fr', novel: 'Keep my text', sourceVersion: version })
    expect(JSON.parse(project.novelSetup!)).toMatchObject({ privateNote: 'keep', contentLanguage: 'fr' })
    await prisma.project.update({ where: { id: 2n }, data: { novelSetup: '{bad' } })
    expect((await send({ contentLanguage: 'ja' })).status).toBe(409)
    expect((await prisma.project.findUniqueOrThrow({ where: { id: 2n } })).contentLanguage).toBe('fr')
    expect(fetch).not.toHaveBeenCalled()
})
it.each(['character', 'scene'] as const)('saves a validated %s image once and rejects stale, foreign or malformed writes', async kind => {
    const create = { id: 7n, projectId: 2n, name: 'A', canonicalName: 'A', referenceImageUrl: '/api/local-media/old.webp' }
    if (kind === 'character') await prisma.character.create({ data: create })
    else await prisma.scene.create({ data: create })
    const upload = kind === 'character' ? uploadCharacter : uploadScene
    const send = (bytes: Uint8Array, version = '0', type = 'image/png') => upload(new Request('http://localhost', { method: 'POST', headers: { 'content-type': type, 'x-reference-version': version }, body: new Uint8Array(bytes) }), params('7'))
    expect((await send(new Uint8Array([1, 2, 3]))).status).toBe(400)
    const bytes = await sharp({ create: { width: 12, height: 16, channels: 3, background: 'red' } }).png().toBuffer()
    expect((await send(bytes, '0', 'image/jpeg')).status).toBe(400)
    const responses = await Promise.all([send(bytes), send(bytes)])
    expect(responses.map(r => r.status).sort()).toEqual([201, 409])
    const url = (await responses.find(r => r.status === 201)!.json()).data.referenceImageUrl
    expect(url).toMatch(/^\/api\/local-media\/references\/2\//)
    expect((await sharp((await readLocalMedia(url)).data).metadata()).format).toBe('webp')
    expect(await fs.readdir(path.join(dir, 'media', 'references', '2', kind, '7'))).toHaveLength(1)
    const row = kind === 'character' ? await prisma.character.findUniqueOrThrow({ where: { id: 7n } }) : await prisma.scene.findUniqueOrThrow({ where: { id: 7n } })
    expect(JSON.parse(row.referenceCandidates!)).toEqual([url, '/api/local-media/old.webp'])
    if (kind === 'character') expect(await prisma.characterReferenceAsset.count({ where: { characterId: 7n, role: 'full_body', status: 'selected' } })).toBe(1)
    else expect(row.referenceAssets).toMatchObject({ selectedUrls: [url] })
    await prisma.project.update({ where: { id: 2n }, data: { userId: 3n } })
    expect((await send(bytes, '1')).status).toBe(404)
    expect(fetch).not.toHaveBeenCalled()
})
