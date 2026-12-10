'use client'

import { useState } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import type { CreatorInspiration } from '@/lib/creator-inspiration'

export default function CreatorTemplateImport({
    template,
    disabled,
    onApply
}: {
    template: CreatorInspiration
    disabled: boolean
    onApply: (template: CreatorInspiration, settings: boolean) => void
}) {
    const { t } = useI18n()
    const [dismissed, setDismissed] = useState(false)
    if (dismissed) return null
    const apply = (settings: boolean) => {
        onApply(template, settings)
        setDismissed(true)
    }
    return (
        <section
            className="mb-6 min-w-0 rounded-2xl border border-violet-400/30 bg-violet-400/[0.06] p-5 sm:p-6"
            aria-labelledby="incoming-template-title">
            <h2
                id="incoming-template-title"
                className="text-base font-semibold text-white">
                {t('查看模板')}
            </h2>
            <p
                className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-300"
                data-i18n-skip
                translate="no">
                {template.prompt}
            </p>
            <p className="mt-3 text-xs leading-6 text-slate-400">{t('模板只设置提示词、比例和时长，沿用当前模型。')}</p>
            <div className="mt-4 flex flex-wrap gap-3">
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => apply(false)}
                    className="app-action rounded-lg border border-white/15 px-4 py-2 text-sm text-violet-200 disabled:opacity-50">
                    {t('只填提示词')}
                </button>
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => apply(true)}
                    className="app-action app-action-primary rounded-lg bg-violet-600 px-4 py-2 text-sm text-white disabled:opacity-50">
                    {t('套用提示词与设置')} · {template.ratio}
                    {template.duration ? ` · ${template.duration}s` : ''}
                </button>
                <button
                    type="button"
                    onClick={() => setDismissed(true)}
                    className="app-action rounded-lg px-4 py-2 text-sm text-slate-400">
                    {t('取消')}
                </button>
            </div>
        </section>
    )
}
