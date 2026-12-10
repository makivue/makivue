import { expect, it } from 'vitest'
import { parseAnimeDraft } from './anime-studio'
import { GLOBAL_ANIMATION_STYLES, listGlobalAnimationStyles } from './global-animation-styles'
import { getVisualStyle } from './novel'
import { findPublicStyle } from './style-detail'
import { getStylePreviewSrc } from './style-preview'
import { appendCreatorPrompt, getCreatorInspirations } from './creator-inspiration'
import { creatorTemplateHref, getCreatorTemplate } from './creator-template-links'
import { parseSubtitleCues, parseSubtitleUrls } from './subtitle-playback'
import { animeCharacterCard, animeCharacterCardFilename } from './anime-character-card'
import { animeReactionCrop, animeWrapText } from './anime-image-export'
import { canonicalProjectGenreLabel } from './project-genres'
import { STORY_THEME_PRESETS } from './story-theme-presets'

it('opens templates by mode, without auto-submission or broken style references', () => {
    for (const mode of ['image', 'video'] as const) {
        expect(getCreatorInspirations(mode)).toHaveLength(6)
        for (const template of getCreatorInspirations(mode)) {
            expect(getCreatorTemplate(template.id, mode)).toBe(template)
            expect(findPublicStyle(template.styleKey)?.key).toBe(template.styleKey)
            expect(creatorTemplateHref(mode, template.id, 'fr')).toBe(`/fr/ai${mode}?template=${template.id}`)
        }
    }
    expect(getCreatorTemplate('image-product', 'video')).toBeUndefined()
    expect(appendCreatorPrompt('draft\nCamera A', 'Camera B', ['Camera A', 'Camera B'])).toBe('draft\nCamera B')
    expect(appendCreatorPrompt('full', 'more', [], 4)).toBe('full')
})
it('restores registered animation styles and uses only bundled artwork including shared samples', () => {
    for (const style of GLOBAL_ANIMATION_STYLES) {
        expect(getVisualStyle(style.key).key).toBe(style.key)
        expect(parseAnimeDraft(JSON.stringify({ style: style.key })).style).toBe(style.key)
        expect(getStylePreviewSrc(style.key, 256)).toBe(`/style-previews/thumbs/256/${style.previewStyleKey}.webp`)
    }
    expect(listGlobalAnimationStyles({ region: 'japan' }).every(style => style.region === 'japan')).toBe(true)
    expect(findPublicStyle('unknown')).toBeUndefined()
    for (const theme of STORY_THEME_PRESETS) expect(canonicalProjectGenreLabel(theme.genre)).toBe(theme.genre)
})
it('exports only authored character card fields and calculates comic text and reaction panel bounds', () => {
    const input = { name: '../Name', appearance: 'A', personality: 'B', motivation: 'C', voice: 'D', lockedDetails: 'E', privateId: 'must-not-export' }
    expect(animeCharacterCardFilename(input.name)).not.toContain('/')
    expect(JSON.stringify(animeCharacterCard(input))).not.toContain(input.privateId)
    expect(animeReactionCrop(900, 600, 3, 5, 0)).toEqual({ x: 600, y: 300, width: 300, height: 300 })
    expect(animeWrapText('第一\n第二', 10, text => text.length)).toEqual(['第一', '第二'])
})
it('removes formatting-only subtitle cues without accepting external subtitle sources', () => {
    expect(parseSubtitleCues('1\n00:00:00,000 --> 00:00:01,000\n**Hello**\n\n2\n00:00:01,000 --> 00:00:02,000\n___')).toEqual([{ start: 0, end: 1, text: 'Hello' }])
    expect(parseSubtitleUrls({ en: 'https://example.invalid/subtitle.vtt', zh: '/api/local-media/test/s.vtt' })).toEqual([{ lang: 'zh', url: '/api/local-media/test/s.vtt' }])
})
