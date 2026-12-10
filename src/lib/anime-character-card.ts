export type AnimeCharacterDocument = { name: string; appearance: string; personality: string; motivation: string; voice: string; lockedDetails: string }

type AnimeCharacterCardV2 = {
    spec: 'chara_card_v2'
    spec_version: '2.0'
    data: {
        name: string
        description: string
        personality: string
        scenario: string
        first_mes: string
        mes_example: string
        creator_notes: string
        system_prompt: string
        post_history_instructions: string
        alternate_greetings: string[]
        tags: string[]
        creator: string
        character_version: string
        extensions: Record<string, never>
    }
}

/** Build a new, text-only Character Card V2 without leaking internal IDs or assets. */
export function animeCharacterCard(character: AnimeCharacterDocument): AnimeCharacterCardV2 {
    const name = character.name
    if (!name.trim()) throw new Error('Character name is required to export a character card')
    const appearance = character.appearance
    const fixedDetails = character.lockedDetails
    const description = [appearance, fixedDetails].filter(Boolean).join('\n\n')
    return {
        spec: 'chara_card_v2',
        spec_version: '2.0',
        data: {
            name,
            description,
            personality: character.personality,
            scenario: character.motivation,
            first_mes: '',
            mes_example: '',
            creator_notes: character.voice,
            system_prompt: '',
            post_history_instructions: '',
            alternate_greetings: [],
            tags: [],
            creator: '',
            character_version: '1.0',
            extensions: {}
        }
    }
}

export function animeCharacterCardFilename(name: string) {
    const safe =
        Array.from(
            name
                .trim()
                .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
                .replace(/\s+/g, ' ')
        )
            .slice(0, 80)
            .join('') || 'character'
    return `${safe}-character-card-v2.json`
}
