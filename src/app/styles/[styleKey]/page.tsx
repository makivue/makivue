import { headers } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { defaultLocale, isLocale, localizePath } from '@/i18n/config'
import { translateMessage } from '@/i18n/catalog'
import { findPublicStyle, getStyleDetailCopy } from '@/lib/style-detail'
import { getStylePreviewSrc } from '@/lib/style-preview'
import { getGlobalAnimationStyle } from '@/lib/global-animation-styles'
import { globalAnimationCopy } from '@/i18n/global-animation-copy'

type Props = { params: Promise<{ styleKey: string }> }

async function detail({ params }: Props) {
    const style = findPublicStyle((await params).styleKey)
    if (!style) notFound()
    const requested = (await headers()).get('x-app-locale')
    const locale = isLocale(requested) ? requested : defaultLocale
    return { style, locale, copy: getStyleDetailCopy(style, locale) }
}

export async function generateMetadata(props: Props) {
    const { copy } = await detail(props)
    return { title: copy.title, description: copy.description, robots: { index: false, follow: false } }
}

export default async function StylePage(props: Props) {
    const { style, locale, copy } = await detail(props)
    const shared = getGlobalAnimationStyle(style.key)?.previewStatus === 'shared-preview'
    const t = (source: string) => translateMessage(locale, source)
    return (
        <main className="app-page mx-auto max-w-3xl space-y-5 px-6 py-8">
            <Link href={localizePath(`/styles?visualStyle=${style.key}`, locale)}>{t('风格库')}</Link>
            <h1 className="text-3xl font-semibold">{copy.name}</h1>
            <figure>
                <Image src={getStylePreviewSrc(style.key)} alt={copy.name} loading="eager" width={384} height={683} className="max-h-[60vh] w-auto rounded-xl" />
                {shared && <figcaption>{globalAnimationCopy[locale].sampleNote}</figcaption>}
            </figure>
            <p>{copy.description}</p>
            <Link className="inline-block rounded-lg bg-violet-700 px-4 py-2 text-white" href={localizePath(`/?visualStyle=${style.key}`, locale)}>{t('应用并返回创作')}</Link>
        </main>
    )
}
