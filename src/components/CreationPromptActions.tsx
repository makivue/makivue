'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function CreationPromptActions({ prompt, href, labels }: { prompt: string; href: string; labels: { copy: string; copied: string; failed: string; apply: string } }) {
    const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
    return (
        <div className="mt-5">
            <div className="flex flex-wrap gap-3">
                <button
                    type="button"
                    className="app-action rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-violet-200 hover:bg-white/5"
                    onClick={async () => {
                        try {
                            await navigator.clipboard.writeText(prompt)
                            setStatus('copied')
                        } catch {
                            setStatus('failed')
                        }
                    }}>
                    {status === 'copied' ? labels.copied : labels.copy}
                </button>
                <Link
                    href={href}
                    className="app-action app-action-primary rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500">
                    {labels.apply}
                </Link>
            </div>
            <p
                role="status"
                className="mt-2 text-sm text-slate-400">
                {status === 'failed' ? labels.failed : status === 'copied' ? labels.copied : ''}
            </p>
        </div>
    )
}
