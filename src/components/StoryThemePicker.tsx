'use client'

import { useId, useState } from 'react'
import { Check, Search } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { STORY_THEME_GROUPS, STORY_THEME_PRESETS } from '@/lib/story-theme-presets'

export default function StoryThemePicker({ value, onChange }: { value: readonly string[]; onChange: (tags: string[]) => void }) {
    const { t } = useI18n()
    const id = useId()
    const selected = new Set(value)
    const [groupKey, setGroupKey] = useState('all')
    const [query, setQuery] = useState('')
    const search = query.trim().toLocaleLowerCase()
    const visibleThemes = STORY_THEME_PRESETS.filter(theme =>
        search ? [theme.label, theme.hint, t(theme.label), t(theme.hint)].join(' ').toLocaleLowerCase().includes(search) : groupKey === 'all' || theme.group === groupKey
    )
    return (
        <fieldset className="min-w-0 space-y-3 rounded-xl border border-[var(--app-border)] bg-[var(--app-bg)] p-3">
            <legend className="px-1 text-sm font-medium text-[var(--app-text)]">{t('题材与情绪')}</legend>
            <p className="text-xs leading-5 text-[var(--app-text-muted)]">{t('可多选，与视觉风格自由组合。')}</p>
            <label className="flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-2.5 py-2 text-xs text-[var(--app-text-muted)]">
                <Search size={14} />
                <input
                    className="min-w-0 flex-1 bg-transparent text-[var(--app-text)] outline-none"
                    type="search"
                    aria-label={t('搜索题材与关系')}
                    placeholder={t('搜索题材与关系')}
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                />
            </label>
            <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label={t('题材分类')}>
                <button
                    type="button"
                    aria-pressed={!search && groupKey === 'all'}
                    onClick={() => {
                        setGroupKey('all')
                        setQuery('')
                    }}
                    className={`rounded-lg border px-2.5 py-2 text-xs ${!search && groupKey === 'all' ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300' : 'border-[var(--app-border)] text-[var(--app-text-muted)]'}`}>
                    {t('全部题材')} · {STORY_THEME_PRESETS.length}
                </button>
                {STORY_THEME_GROUPS.map(group => (
                    <button
                        key={group.key}
                        type="button"
                        aria-pressed={!search && groupKey === group.key}
                        onClick={() => {
                            setGroupKey(group.key)
                            setQuery('')
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-xs ${!search && groupKey === group.key ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300' : 'border-[var(--app-border)] text-[var(--app-text-muted)]'}`}>
                        {t(group.label)}
                    </button>
                ))}
            </div>
            {value.length > 0 && (
                <div
                    className="flex flex-wrap items-center gap-1.5 border-t border-[var(--app-border)] pt-2"
                    aria-label={t('已选题材')}>
                    <span className="text-xs text-[var(--app-text-muted)]">
                        {t('已选题材')} {value.length}/12
                    </span>
                    {value.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            aria-label={`${t('移除')} ${t(tag)}`}
                            onClick={() => onChange(value.filter(item => item !== tag))}
                            className="rounded-full border border-cyan-400/40 px-2 py-1 text-xs text-cyan-300">
                            {t(tag)} ×
                        </button>
                    ))}
                </div>
            )}
            <div
                role="group"
                aria-labelledby={id}>
                <p
                    id={id}
                    className="mb-2 text-xs font-medium text-[var(--app-text-muted)]">
                    {search ? t('搜索结果') : groupKey === 'all' ? t('全部题材') : t(STORY_THEME_GROUPS.find(group => group.key === groupKey)!.label)}
                </p>
                <div className="flex max-h-64 flex-wrap gap-1.5 overflow-y-auto">
                    {visibleThemes.map(theme => {
                        const active = selected.has(theme.tag)
                        return (
                            <button
                                key={theme.key}
                                type="button"
                                aria-pressed={active}
                                title={t(theme.hint)}
                                disabled={!active && value.length >= 12}
                                onClick={() => onChange(active ? value.filter(tag => tag !== theme.tag) : [...value, theme.tag])}
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs transition-colors ${active ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300' : 'border-[var(--app-border)] text-[var(--app-text-muted)] hover:border-cyan-400/40 hover:text-[var(--app-text)]'}`}>
                                {active && <Check size={11} />}
                                {t(theme.label)}
                            </button>
                        )
                    })}
                </div>
                {visibleThemes.length === 0 && <p className="text-xs text-[var(--app-text-muted)]">{t('没有匹配的题材')}</p>}
            </div>
        </fieldset>
    )
}
