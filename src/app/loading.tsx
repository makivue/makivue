'use client'

import { useI18n } from '@/i18n/I18nProvider'

// A shared boundary lets dynamic routes prefetch their shell and stream content.
export default function Loading() {
    const { t } = useI18n()
    return (
        <main
            aria-busy="true"
            className="mx-auto min-h-screen max-w-7xl px-6 py-24">
            <p
                role="status"
                className="mb-8 text-sm text-gray-400">
                {t('加载中...')}
            </p>
            <div
                aria-hidden="true"
                className="space-y-6">
                <div className="h-8 w-48 rounded-lg bg-gray-800" />
                <div className="h-72 rounded-2xl border border-gray-800 bg-gray-900" />
                <div className="grid gap-6 sm:grid-cols-3">
                    {Array.from({ length: 3 }, (_, index) => (
                        <div
                            key={index}
                            className="h-40 rounded-xl bg-gray-900"
                        />
                    ))}
                </div>
            </div>
        </main>
    )
}
