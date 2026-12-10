import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { chatQwenText, qwenTextConfig } from './qwen-text'

beforeEach(() => {
    vi.stubEnv('QWEN_TEXT_API_KEY', 'fixture-user-key')
    vi.stubEnv('QWEN_TEXT_BASE_URL', '')
    vi.stubEnv('DASHSCOPE_API_KEY', '')
    vi.stubEnv('PROVIDER_QUOTA_ENABLED', '0')
})
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs() })
it('only sends the local key to an official endpoint and returns content, not reasoning', async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: '{"ok":true}', reasoning_content: 'hidden' } }] }))
    vi.stubGlobal('fetch', fetch)
    expect(await chatQwenText([{ role: 'user', content: 'fixture' }], { json: true })).toBe('{"ok":true}')
    const [url, init] = fetch.mock.calls[0]
    expect(url).toBe('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions')
    expect(init.redirect).toBe('error')
    expect(init.headers.Authorization).toBe('Bearer fixture-user-key')
    expect(JSON.parse(init.body)).toMatchObject({ model: 'qwen4-max', stream: false, response_format: { type: 'json_object' } })
})
it('rejects arbitrary hosts and never borrows unrelated model keys', () => {
    vi.stubEnv('QWEN_TEXT_BASE_URL', 'https://dashscope.aliyuncs.com.example.invalid')
    expect(qwenTextConfig).toThrow('official')
    vi.stubEnv('QWEN_TEXT_API_KEY', '')
    vi.stubEnv('OPENAI_API_KEY', 'fixture-other-provider')
    expect(qwenTextConfig).toThrow('not configured')
})
