'use client'

import { useSyncExternalStore } from 'react'
import { translateMessage } from '@/i18n/catalog'
import { localeFromPathname } from '@/i18n/config'

const subscribe = () => () => undefined
const serverLocale = () => 'en' as const

// This boundary replaces RootLayout, so recovery must work without its providers,
// styles or navigation context (including when a deployment chunk fails to load).
export default function GlobalError({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
    const locale = useSyncExternalStore(subscribe, () => localeFromPathname(window.location.pathname), serverLocale)
    const t = (source: string) => translateMessage(locale, source)
    return (
        <html lang={locale}>
            <body style={{ margin: 0, background: '#080b12', color: '#f3f8ff', fontFamily: 'system-ui, sans-serif' }}>
                <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 24px', textAlign: 'center' }}>
                    <h1
                        role="alert"
                        style={{ fontSize: 24 }}>
                        {t('加载失败，请重试')}
                    </h1>
                    <button
                        type="button"
                        onClick={() => unstable_retry()}
                        style={{ border: '1px solid #64748b', borderRadius: 12, padding: '12px 24px', background: '#334155', color: '#fff', cursor: 'pointer' }}>
                        {t('重试')}
                    </button>
                    <a
                        href=""
                        style={{ color: '#a5d8ff' }}>
                        {t('重新加载')}
                    </a>
                </main>
            </body>
        </html>
    )
}
