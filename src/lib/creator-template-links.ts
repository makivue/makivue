import { localizePath, type Locale } from '@/i18n/config'
import { editorialTemplates } from '@/i18n/creation-scene-templates'
import { CREATOR_INSPIRATIONS, type CreatorInspiration } from './creator-inspiration'

export function getCreatorTemplate(id: string, mode: CreatorInspiration['mode']): CreatorInspiration | undefined {
    return [...CREATOR_INSPIRATIONS, ...editorialTemplates].find(template => template.id === id && template.mode === mode)
}

export function creatorTemplateHref(mode: CreatorInspiration['mode'], id: string, locale: Locale): string {
    return `${localizePath(mode === 'image' ? '/aiimage' : '/aivideo', locale)}?${new URLSearchParams({ template: id })}`
}
