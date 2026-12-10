import 'server-only'
import { fetchTimeoutSignal } from '@/lib/fetch-timeout'
import type { ProviderTokenUsageObserver } from '@/lib/himodels-token-usage'
import { fetchWithProviderQuota } from '@/lib/provider-quota'
import { reportProviderTokenUsage } from '@/lib/provider-token-usage.server'

export function qwenTextConfig() {
    const apiKey = process.env.QWEN_TEXT_API_KEY?.trim() || process.env.DASHSCOPE_API_KEY?.trim()
    if (!apiKey) throw new Error('Qwen text API key not configured: set QWEN_TEXT_API_KEY or DASHSCOPE_API_KEY.')
    const endpoint = new URL(process.env.QWEN_TEXT_BASE_URL?.trim() || 'https://dashscope.aliyuncs.com')
    const beijing = endpoint.hostname === 'dashscope.aliyuncs.com'
    if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password || endpoint.port || endpoint.search || endpoint.hash || !['/', '/compatible-mode/v1', '/compatible-mode/v1/'].includes(endpoint.pathname) || (!beijing && !/^[a-z0-9-]+\.eu-central-1\.maas\.aliyuncs\.com$/.test(endpoint.hostname))) {
        throw new Error('Qwen text requires an official DashScope endpoint.')
    }
    if (!beijing && !process.env.QWEN_TEXT_API_KEY?.trim()) throw new Error('Set a region-specific QWEN_TEXT_API_KEY for this endpoint.')
    return { apiKey, url: `${endpoint.origin}/compatible-mode/v1/chat/completions` }
}

export async function chatQwenText(messages: { role: 'user' | 'assistant' | 'system'; content: string }[], options: { json?: boolean; maxTokens?: number; temperature?: number; timeoutMs?: number; onUsage?: ProviderTokenUsageObserver }) {
    const { apiKey, url } = qwenTextConfig()
    const model = 'qwen4-max'
    const sentAt = new Date().toISOString()
    const response = await fetchWithProviderQuota(url, {
        method: 'POST',
        redirect: 'error',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model,
            messages: options.json ? [{ role: 'system', content: 'Return a valid JSON object only.' }, ...messages] : messages,
            enable_thinking: false,
            stream: false,
            max_completion_tokens: Math.min(options.maxTokens ?? 32_768, 131_072),
            temperature: options.temperature,
            ...(options.json ? { response_format: { type: 'json_object' } } : {})
        }),
        signal: fetchTimeoutSignal(options.timeoutMs ?? 600_000)
    }, { provider: 'qwen', model })
    if (!response.ok) throw new Error(`Qwen text request failed (HTTP ${response.status}).`)
    const payload = await response.json()
    await reportProviderTokenUsage({ provider: 'qwen', model, endpoint: new URL(url).pathname, sentAt, response, payload, observer: options.onUsage })
    const choice = payload?.choices?.[0]
    if (choice?.finish_reason === 'length') throw new Error('Qwen text output was truncated.')
    const content = choice?.message?.content
    if (typeof content !== 'string' || !content.trim()) throw new Error('Qwen text returned no content.')
    return content
}
