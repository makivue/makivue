'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { clientFetch, readApiJson } from '@/lib/client-fetch'
import DiagnosticMessage from '@/components/DiagnosticMessage'

export default function CreatorPromptEditor({ mode, prompt, disabled, onApply }: { mode: 'image' | 'video'; prompt: string; disabled: boolean; onApply: (text: string) => void }) {
    const { t } = useI18n()
    const controller = useRef<AbortController | null>(null)
    const [busy, setBusy] = useState(false)
    const [draft, setDraft] = useState<{ source: string; text: string } | null>(null)
    const [error, setError] = useState('')
    useEffect(() => () => controller.current?.abort(), [])
    async function suggest(action: 'rewrite' | 'expand') {
        if (controller.current || disabled || !prompt.trim()) return
        const request = new AbortController()
        controller.current = request
        setBusy(true)
        setError('')
        setDraft(null)
        try {
            const response = await clientFetch('/api/create/prompt', { method: 'POST', body: JSON.stringify({ mode, text: prompt, action }), timeoutMs: 105_000, signal: request.signal })
            const json = await readApiJson(response)
            if (!response.ok || !json.success || typeof json.data?.text !== 'string') throw new Error(json.error || t('生成失败'))
            if (!request.signal.aborted) setDraft({ source: prompt, text: json.data.text })
        } catch (err) {
            if (!request.signal.aborted) setError(err instanceof Error ? err.message : t('生成失败'))
        } finally {
            controller.current = null
            if (!request.signal.aborted) setBusy(false)
        }
    }
    return (
        <section className="my-3 space-y-2 text-sm" aria-busy={busy}>
            <div className="flex flex-wrap gap-3">
                {(['rewrite', 'expand'] as const).map(action => <button key={action} type="button" className="rounded border px-2 py-1" disabled={disabled || busy || !prompt.trim()} onClick={() => void suggest(action)}>{t(action === 'rewrite' ? 'AI 改写' : 'AI 扩写')}</button>)}
            </div>
            {draft && <>
                <p className="whitespace-pre-wrap" translate="no" data-i18n-skip>{draft.text}</p>
                <button type="button" disabled={disabled || draft.source !== prompt} onClick={() => { onApply(draft.text); setDraft(null) }}>{t('应用')}</button>
                <button type="button" className="ms-3" onClick={() => setDraft(null)}>{t('取消')}</button>
            </>}
            {error && <p role="alert"><DiagnosticMessage message={error} /></p>}
        </section>
    )
}
