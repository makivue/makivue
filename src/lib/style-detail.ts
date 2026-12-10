import { translateMessage } from '@/i18n/catalog'
import type { Locale } from '@/i18n/config'
import { getAnimeStyleRecipe } from '@/i18n/anime-style-recipes'
import { getGlobalAnimationStyle } from './global-animation-styles'
import { VISUAL_STYLE_PRESETS, type VisualStylePreset } from './novel'
import { getRegionalStoryPreset, REGIONAL_STORY_GROUPS } from './regional-story-presets'

export function styleDetailPath(styleKey: string): string {
    return `/styles/${styleKey}`
}

/** Public URLs must never silently fall back to the default creation style. */
export function findPublicStyle(styleKey: string): VisualStylePreset | undefined {
    return VISUAL_STYLE_PRESETS.find(style => style.key === styleKey)
}

export function getStyleDetailCopy(style: VisualStylePreset, locale: Locale) {
    const regional = getRegionalStoryPreset(style.key)
    const region = REGIONAL_STORY_GROUPS.find(group => group.key === regional?.region)
    const name = [region ? translateMessage(locale, region.label) : null, translateMessage(locale, style.label)].filter(Boolean).join(' · ')
    const hint = translateMessage(locale, style.hint)
    const hasSharedName = !region && VISUAL_STYLE_PRESETS.some(other => other.key !== style.key && translateMessage(locale, other.label) === name)
    const animation = getGlobalAnimationStyle(style.key)
    const recipe = getAnimeStyleRecipe(style.key)
    const visualDirection = locale === 'en' || locale === 'zh' ? recipe?.visualDirection[locale] : undefined
    const context = locale === 'zh' ? animation?.culturalContextZh : locale === 'en' ? animation?.culturalContext : undefined
    const description = [hint, visualDirection ?? context].filter(Boolean).join(' · ')
    return {
        name,
        hint,
        title: `${name}${hasSharedName ? ` · ${hint}` : ''} · ${translateMessage(locale, '风格预览')}`,
        description,
        visualDirection: visualDirection ?? context,
        keywords: [name, translateMessage(locale, '风格库')]
    }
}
