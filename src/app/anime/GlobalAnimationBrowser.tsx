'use client'

import { useState } from 'react'
import { Check, Globe2, Search, SlidersHorizontal } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { animationContextZh, animationGenreZh, globalAnimationCopy } from '@/i18n/global-animation-copy'
import CustomSelect from '@/components/CustomSelect'
import OptimizedMediaImage from '@/components/OptimizedMediaImage'
import {
    ANIMATION_AUDIENCE_FILTERS,
    ANIMATION_FORMAT_FILTERS,
    ANIMATION_MEDIUM_FILTERS,
    ANIMATION_REGION_FILTERS,
    GLOBAL_ANIMATION_STYLES,
    animationStyleLabel,
    listGlobalAnimationStyles,
    type AnimationAudience,
    type AnimationFormat,
    type AnimationMedium,
    type AnimationRegion,
    type GlobalAnimationStyleMetadata
} from '@/lib/global-animation-styles'
import { getStylePreviewSrc } from '@/lib/style-preview'
import styles from './GlobalAnimationBrowser.module.css'

type Filter = { region: string; medium: string; audience: string; format: string; genre: string }
const emptyFilters: Filter = { region: '', medium: '', audience: '', format: '', genre: '' }
const genres = [...new Set(GLOBAL_ANIMATION_STYLES.flatMap(style => style.genres))].sort()

function AnimationPoster({ style, full = false }: { style: GlobalAnimationStyleMetadata; full?: boolean }) {
    const { locale, t } = useI18n()
    const [failed, setFailed] = useState(false)
    return (
        <span className={full ? styles.fullPoster : styles.poster}>
            {failed ? (
                <span className={styles.unavailable}>{t('暂无预览')}</span>
            ) : (
                <OptimizedMediaImage
                    src={getStylePreviewSrc(style.key, full ? undefined : 384)}
                    alt={`${animationStyleLabel(style.label, locale)} · ${t('风格预览')}`}
                    fill
                    loading={full ? 'eager' : 'lazy'}
                    onError={() => setFailed(true)}
                />
            )}
            {style.previewStatus === 'shared-preview' && <small title={globalAnimationCopy[locale].sampleNote}>{globalAnimationCopy[locale].sample}</small>}
        </span>
    )
}

export default function GlobalAnimationBrowser({
    value,
    disabled,
    onChange
}: {
    value: string
    disabled: boolean
    onChange: (value: string) => void
}) {
    const { locale, t } = useI18n()
    const copy = globalAnimationCopy[locale]
    const [filters, setFilters] = useState<Filter>(emptyFilters)
    const [query, setQuery] = useState('')
    const label = (text: string) => animationStyleLabel(text, locale)
    const genreLabel = (genre: string) => (locale === 'zh' ? (animationGenreZh[genre] ?? genre) : genre.replaceAll('-', ' '))
    const filtered = listGlobalAnimationStyles({
        ...(filters.region ? { region: filters.region as AnimationRegion } : {}),
        ...(filters.medium ? { medium: filters.medium as AnimationMedium } : {}),
        ...(filters.audience ? { audience: filters.audience as AnimationAudience } : {}),
        ...(filters.format ? { formats: [filters.format as AnimationFormat] } : {})
    }).filter(style => {
        if (filters.genre && !style.genres.includes(filters.genre)) return false
        const haystack = [
            style.key,
            style.label,
            style.culturalContext,
            style.culturalContextZh,
            animationContextZh[style.key],
            ...(style.searchTerms ?? []),
            ANIMATION_REGION_FILTERS.find(item => item.value === style.region)?.label,
            ANIMATION_MEDIUM_FILTERS.find(item => item.value === style.medium)?.label,
            ...style.genres.map(genreLabel)
        ]
            .join(' ')
            .toLocaleLowerCase()
        return haystack.includes(query.trim().toLocaleLowerCase())
    })
    const active = Boolean(query || Object.values(filters).some(Boolean))
    const selectOptions = (items: readonly { value: string; label: string }[]) => [{ value: '', label: copy.all }, ...items.map(item => ({ value: item.value, label: label(item.label) }))]
    const field = (key: keyof Filter, title: string, options: { value: string; label: string }[]) => (
        <div className={styles.field}>
            <span>{title}</span>
            <CustomSelect
                ariaLabel={title}
                value={filters[key]}
                onChange={next => setFilters(current => ({ ...current, [key]: next }))}
                options={options}
            />
        </div>
    )
    const shortcuts: { label: string; filters: Filter }[] = [
        { label: copy.all, filters: emptyFilters },
        { label: copy.japanese, filters: { ...emptyFilters, region: 'japan' } },
        { label: copy.mature, filters: { ...emptyFilters, audience: 'adult' } },
        { label: genreLabel('romance'), filters: { ...emptyFilters, genre: 'romance' } },
        { label: genreLabel('thriller'), filters: { ...emptyFilters, genre: 'thriller' } },
        { label: genreLabel('horror'), filters: { ...emptyFilters, genre: 'horror' } },
        { label: genreLabel('action'), filters: { ...emptyFilters, genre: 'action' } }
    ]

    return (
        <section
            className={styles.library}
            aria-labelledby="global-animation-title"
            data-i18n-skip>
            <div className={styles.heading}>
                <Globe2 size={20} />
                <h2 id="global-animation-title">{copy.title}</h2>
                <span>{GLOBAL_ANIMATION_STYLES.length}</span>
            </div>
            <div
                className={styles.shortcuts}
                role="group"
                aria-label={copy.browse}>
                {shortcuts.map(shortcut => (
                    <button
                        key={shortcut.label}
                        type="button"
                        aria-pressed={!query && Object.keys(emptyFilters).every(key => filters[key as keyof Filter] === shortcut.filters[key as keyof Filter])}
                        onClick={() => {
                            setFilters(shortcut.filters)
                            setQuery('')
                        }}>
                        {shortcut.label}
                    </button>
                ))}
            </div>
            <label className={styles.search}>
                <Search size={16} />
                <input
                    type="search"
                    aria-label={copy.search}
                    placeholder={copy.search}
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                />
            </label>
            <details className={styles.advanced}>
                <summary>
                    <SlidersHorizontal size={14} />
                    {t('设置')}
                </summary>
                <div className={styles.filters}>
                    {field('region', copy.region, selectOptions(ANIMATION_REGION_FILTERS))}
                    {field('medium', copy.medium, selectOptions(ANIMATION_MEDIUM_FILTERS))}
                    {field('genre', copy.genre, [{ value: '', label: copy.all }, ...genres.map(value => ({ value, label: genreLabel(value) }))])}
                    {field('audience', copy.audience, selectOptions(ANIMATION_AUDIENCE_FILTERS))}
                    {field('format', copy.format, selectOptions(ANIMATION_FORMAT_FILTERS))}
                </div>
            </details>
            <div className={styles.results}>
                <span
                    role="status"
                    aria-live="polite">
                    {filtered.length} / {GLOBAL_ANIMATION_STYLES.length} {copy.results}
                </span>
                {active && (
                    <button
                        type="button"
                        onClick={() => {
                            setFilters(emptyFilters)
                            setQuery('')
                        }}>
                        {copy.reset}
                    </button>
                )}
            </div>
            <div className={styles.grid}>
                {filtered.map(style => (
                    <div
                        key={style.key}
                        className={styles.card}
                        data-selected={value === style.key}>
                        <button
                            type="button"
                            className={styles.selectCard}
                            disabled={disabled}
                            aria-pressed={value === style.key}
                            aria-label={label(style.label)}
                            onClick={() => onChange(style.key)}>
                            <AnimationPoster style={style} />
                            {value === style.key && (
                                <Check
                                    className={styles.check}
                                    size={20}
                                />
                            )}
                            <span className={styles.cardInfo}>
                                <strong>{label(style.label)}</strong>
                                <span className={styles.medium}>{label(ANIMATION_MEDIUM_FILTERS.find(item => item.value === style.medium)!.label)}</span>
                                <span className={styles.cardTags}>
                                    {style.audience === 'adult' && <span data-mature>{label(ANIMATION_AUDIENCE_FILTERS.find(item => item.value === 'adult')!.label)}</span>}
                                    {style.genres.slice(0, 2).map(genre => (
                                        <span key={genre}>{genreLabel(genre)}</span>
                                    ))}
                                </span>
                            </span>
                        </button>
                    </div>
                ))}
            </div>
            {filtered.length === 0 && <p className={styles.empty}>{copy.noResults}</p>}
        </section>
    )
}
