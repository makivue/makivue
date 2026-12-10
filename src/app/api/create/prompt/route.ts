import { assertTextModelConfigured, chat, getConfiguredTextModelName } from '@/services/llm'
import { apiError, apiResponse } from '@/lib/utils'

export const maxDuration = 120

/** Return a suggestion only. No generation job, asset or prompt is saved here. */
export async function POST(req: Request) {
    const body = await req.json().catch(() => null)
    if (!body || !['image', 'video'].includes(body.mode) || !['rewrite', 'expand'].includes(body.action) || typeof body.text !== 'string' || !body.text.trim() || body.text.length > 4000) return apiError('Invalid prompt or action.')
    try {
        const model = await getConfiguredTextModelName()
        await assertTextModelConfigured(model)
        const text = (await chat([
            { role: 'system', content: `Edit the supplied ${body.mode} prompt. ${body.action === 'expand' ? 'Expand only unspecified visual details consistent with the author’s intent.' : 'Rewrite for clarity without unnecessarily lengthening it.'} Preserve the language, subjects, dialogue, actions, style and constraints. Return only the revised prompt, within 4000 characters.` },
            { role: 'user', content: body.text }
        ], { model, maxTokens: 4000, timeoutMs: 90_000, attempts: 1 })).trim()
        if (!text || text.length > 4000) return apiError('The suggestion is empty or exceeds the prompt limit.', 422)
        return apiResponse({ text })
    } catch {
        return apiError('Unable to edit the prompt. Check your text model configuration and try again.', 503)
    }
}
