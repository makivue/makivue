import { describe, expect, it } from 'vitest'
import { canonicalProjectGenreLabel, PROJECT_GENRES } from './project-genres'

describe('project genres', () => {
    it('provides the common international genres with stable codes', () => {
        expect(PROJECT_GENRES).toHaveLength(40)
        expect(PROJECT_GENRES.map(genre => genre.code)).toEqual([
            'drama',
            'romance',
            'comedy',
            'thriller',
            'mystery',
            'crime',
            'action',
            'adventure',
            'horror',
            'sci_fi',
            'fantasy',
            'historical',
            'family',
            'coming_of_age',
            'urban',
            'xuanhuan',
            'wealthy_family',
            'political_intrigue',
            'xianxia',
            'revenge',
            'time_travel',
            'supernatural',
            'survival',
            'workplace',
            'slice_of_life',
            'sports',
            'musical',
            'wuxia',
            'war',
            'documentary',
            'western',
            'biography',
            'espionage',
            'legal',
            'medical',
            'political',
            'social',
            'rural',
            'disaster',
            'mythology'
        ])
    })

    it('maps legacy and English values to the global genre labels', () => {
        expect(canonicalProjectGenreLabel('都市')).toBe('都市')
        expect(canonicalProjectGenreLabel('言情')).toBe('爱情')
        expect(canonicalProjectGenreLabel('仙侠')).toBe('仙侠')
        expect(canonicalProjectGenreLabel('Coming-of-age')).toBe('青春成长')
    })

    it('keeps short-drama genres distinct when normalizing imported directions', () => {
        expect(canonicalProjectGenreLabel('职场')).toBe('职场 / 商战')
        expect(canonicalProjectGenreLabel('重生')).toBe('穿越 / 重生')
        expect(canonicalProjectGenreLabel('Werewolf')).toBe('超自然')
        expect(canonicalProjectGenreLabel('post-apocalyptic')).toBe('末日 / 生存')
        expect(canonicalProjectGenreLabel('time_travel')).toBe('穿越 / 重生')
        expect(canonicalProjectGenreLabel('slice_of_life')).toBe('生活 / 治愈')
    })

    it('recognizes screen genre and short-drama labels without treating formats as genres', () => {
        expect(canonicalProjectGenreLabel('Western')).toBe('西部')
        expect(canonicalProjectGenreLabel('西部片')).toBe('西部')
        expect(canonicalProjectGenreLabel('Biopic')).toBe('人物传记')
        expect(canonicalProjectGenreLabel('Family Drama')).toBe('家庭')
        expect(canonicalProjectGenreLabel('High Fantasy')).toBe('奇幻')
        expect(canonicalProjectGenreLabel('spy thriller')).toBe('谍战')
        expect(canonicalProjectGenreLabel('courtroom drama')).toBe('律政')
        expect(canonicalProjectGenreLabel('medical drama')).toBe('医疗')
        expect(canonicalProjectGenreLabel('political thriller')).toBe('政治')
        expect(canonicalProjectGenreLabel('social realism')).toBe('社会现实')
        expect(canonicalProjectGenreLabel('rural drama')).toBe('乡村')
        expect(canonicalProjectGenreLabel('disaster film')).toBe('灾难')
        expect(canonicalProjectGenreLabel('mythology')).toBe('神话')
        expect(canonicalProjectGenreLabel('Rags to Riches')).toBe('复仇 / 逆袭')
        for (const value of ['Animation', 'Kids', 'Interactive', 'Young Adult', 'Reality', 'Talk']) {
            expect(canonicalProjectGenreLabel(value)).toBeNull()
        }
    })
})
