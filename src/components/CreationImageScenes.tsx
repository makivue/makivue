import Link from 'next/link'
import { isGuideSlug } from '@/i18n/creation-guide-config'
import { imageSceneEditions } from '@/i18n/image-creation-scenes'
import { localizePath, type Locale } from '@/i18n/config'
import { creatorTemplateHref, getCreatorTemplate } from '@/lib/creator-template-links'
import { getStylePreviewSrc } from '@/lib/style-preview'
import CreationPromptActions from './CreationPromptActions'

export default function CreationImageScenes({ locale }: { locale: Locale }) {
    if (!Object.hasOwn(imageSceneEditions, locale)) return null
    const copy = imageSceneEditions[locale as keyof typeof imageSceneEditions]
    return (
        <section
            className="mt-14"
            aria-labelledby="image-scenes-title">
            <h2
                id="image-scenes-title"
                className="text-2xl font-semibold text-white">
                {copy.heading}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">{copy.intro}</p>
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
                {copy.scenes.map(scene => {
                    const template = getCreatorTemplate(scene.id, 'image')!
                    return (
                        <article
                            key={scene.id}
                            className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
                            <figure>
                                {/* Examples use bundled style library thumbnails. */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={getStylePreviewSrc(template.styleKey, 384)}
                                    alt={`${scene.title} · ${copy.alt}`}
                                    width={384}
                                    height={683}
                                    loading="lazy"
                                    className="aspect-[4/3] w-full object-cover object-top"
                                />
                                <figcaption className="px-5 pt-3 text-xs leading-5 text-slate-400">{copy.sample}</figcaption>
                            </figure>
                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-white">{scene.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">{scene.text}</p>
                                <details className="mt-4 text-sm leading-7 text-slate-300">
                                    <summary className="cursor-pointer font-semibold text-violet-200">
                                        {copy.prompt} · {template.ratio}
                                    </summary>
                                    <p
                                        className="mt-3 whitespace-pre-wrap break-words"
                                        lang="en">
                                        {template.prompt}
                                    </p>
                                </details>
                                <CreationPromptActions
                                    prompt={template.prompt}
                                    href={creatorTemplateHref('image', scene.id, locale)}
                                    labels={copy}
                                />
                                {isGuideSlug(scene.guide) && <Link
                                    href={localizePath(`/guides/${scene.guide}`, locale)}
                                    className="mt-3 inline-block text-sm text-violet-200 underline underline-offset-4">
                                    {copy.guide}
                                </Link>}
                            </div>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}
