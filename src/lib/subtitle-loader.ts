import { clientFetch } from './client-fetch'
import { parseSubtitleCues, type SubtitleCue } from './subtitle-playback'

/** Include body consumption in the retry: fetch can succeed before a stream fails. */
export async function loadSubtitleCues(endpoint: string, signal: AbortSignal): Promise<SubtitleCue[]> {
    for (let attempt = 0; ; attempt++) {
        signal.throwIfAborted()
        let retryable = true
        try {
            const response = await clientFetch(endpoint, { signal, timeoutMs: 35_000, cache: 'no-store' })
            if (!response.ok) {
                // Authenticated GETs already retry these statuses in clientFetch.
                retryable = false
                throw new Error('subtitle-load-failed')
            }
            const text = await response.text()
            const cues = parseSubtitleCues(text)
            // A valid file containing only discarded formatting cues is loaded,
            // with nothing to display. Malformed responses still get a retry.
            if (!cues.length && !/(?:\d{2,}:)?\d{2}:\d{2}[.,]\d{3}\s+-->\s+(?:\d{2,}:)?\d{2}:\d{2}[.,]\d{3}/.test(text)) throw new Error('subtitle-empty')
            signal.throwIfAborted()
            return cues
        } catch (error) {
            signal.throwIfAborted()
            if (!retryable || attempt >= 1) throw error
            await new Promise(resolve => setTimeout(resolve, 250))
        }
    }
}
