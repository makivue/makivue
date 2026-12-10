import type { CreatorInspiration } from '@/lib/creator-inspiration'

// Editorial templates are separate from the six inspiration cards in each studio.
export const editorialTemplates: readonly CreatorInspiration[] = [
    {
        id: 'image-cover',
        mode: 'image',
        title: 'Short drama cover',
        description: 'Create a cover background, then add the final title in your design editor.',
        prompt: 'Create a vertical short-drama cover background. A young courier in a mustard-yellow raincoat stands beneath a station clock on a rain-soaked platform at blue hour, holding a sealed envelope. Medium full shot, one clear focal character, restrained blue and warm yellow palette, soft cinematic side light. Keep the face and envelope readable at thumbnail size. Leave the upper quarter uncluttered for a title that will be added separately. If a character reference is attached, use it to guide the character design. No lettering, logos or watermark.',
        ratio: '9:16',
        styleKey: 'cinematic'
    },
    {
        id: 'image-comic-localization',
        mode: 'image',
        title: 'Comic lettering layout',
        description: 'Prepare a reference-led layout with empty speech bubbles for reviewed dialogue.',
        prompt: 'Use the attached comic panel as the visual reference. Prepare a lettering-layout draft: retain the panel framing, character appearances, poses, background and speech-bubble reading order as closely as possible. Leave the speech bubbles empty and provide generous internal padding for dialogue that will be added separately in a design editor. Do not invent or translate dialogue. Do not add captions, sound effects or a watermark. Treat the output as a new generated draft; compare all artwork and bubble positions with the original before lettering.',
        ratio: '3:4',
        styleKey: 'anime'
    }
]
