'use client'

import { useI18n } from '@/i18n/I18nProvider'

export default function ErrorPage({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
    const { t, href } = useI18n()
    return (
        <main className="app-page flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
            <h1
                role="alert"
                className="text-xl font-semibold">
                {t('加载失败，请重试')}
            </h1>
            <div className="flex flex-wrap justify-center gap-4">
                <button
                    type="button"
                    onClick={() => unstable_retry()}
                    className="rounded-xl bg-violet-600 px-5 py-3 text-white">
                    {t('重试')}
                </button>
                <a
                    href={href('/')}
                    className="rounded-xl border border-gray-600 px-5 py-3">
                    {t('返回首页')}
                </a>
            </div>
        </main>
    )
}
