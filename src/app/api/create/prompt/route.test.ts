import { beforeEach, expect, it, vi } from 'vitest'
import { POST } from './route'
const mock = vi.hoisted(() => ({ chat: vi.fn(), assertTextModelConfigured: vi.fn(), getConfiguredTextModelName: vi.fn() }))
vi.mock('@/services/llm', () => mock)
const request = (body: unknown) => POST(new Request('http://localhost', { method: 'POST', body: JSON.stringify(body) }))
beforeEach(() => { vi.resetAllMocks(); mock.getConfiguredTextModelName.mockResolvedValue('local-test') })
it('rejects empty, unsupported or oversized prompts without calling a model', async () => {
    for (const value of ['', 'a'.repeat(4001)]) expect((await request({ mode: 'image', action: 'expand', text: value })).status).toBe(400)
    expect((await request({ mode: 'image', action: 'submit', text: 'draft' })).status).toBe(400)
    expect(mock.chat).not.toHaveBeenCalled()
})
it('returns a suggestion only, and never truncates an overlong model output into the draft', async () => {
    mock.chat.mockResolvedValueOnce('New draft').mockResolvedValueOnce('x'.repeat(4001))
    const input = { mode: 'video', action: 'rewrite', text: 'Original draft' }
    expect((await (await request(input)).json()).data.text).toBe('New draft')
    expect(mock.assertTextModelConfigured).toHaveBeenCalledWith('local-test')
    expect((await request(input)).status).toBe(422)
})
