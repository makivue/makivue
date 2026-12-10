import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import { imageLocalizationCopy, imageLocalizationExamples } from '@/i18n/image-localization-examples'

export default function ImageTextExamples({ locale }: { locale: Locale }) {
    const copy = imageLocalizationCopy[locale]
    return (
        <section aria-labelledby="localization-examples-title">
            <h2
                id="localization-examples-title"
                className="text-2xl font-semibold text-white">
                {copy.heading}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">{copy.notice}</p>
            <div className="mt-6 space-y-4">
                {imageLocalizationExamples.map((example, index) => (
                    <details
                        key={example.code}
                        open={index === 0}
                        className="rounded-2xl border border-white/10 p-4 sm:p-5">
                        <summary className="cursor-pointer text-base font-semibold text-violet-200">
                            <span
                                lang={locale === 'en' ? 'en' : example.code}
                                dir="auto">
                                {locale === 'en' ? example.englishName : example.nativeName}
                            </span>
                        </summary>
                        <p className="mt-4 text-sm leading-7 text-slate-300">{copy[example.code]}</p>
                        <Image
                            src={`/editorial/image-localization/${example.slug}.svg`}
                            alt={`${locale === 'en' ? example.englishName : example.nativeName} · ${copy[example.code]}`}
                            width={1200}
                            height={850}
                            className="mt-4 h-auto w-full rounded-xl"
                            unoptimized
                        />
                        <a
                            href={example.reference}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-block text-sm text-violet-200 underline underline-offset-4">
                            {[copy.reference, 'W3C'].join(' · ')}
                        </a>
                    </details>
                ))}
            </div>
        </section>
    )
}
