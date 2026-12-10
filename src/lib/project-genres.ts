// Broad narrative genres, separate from rendering medium, audience and format.
// Film/TV references (expanded 2026-11-04):
// https://vfs.edu/news/movie-subgenres
// https://www.bfi.org.uk/features/genres-where-draw-line
// https://help.imdb.com/article/contribution/titles/genres/GZDRMS6R742JRGAG
// https://developer.themoviedb.org/reference/genre-movie-list.md
// https://developer.themoviedb.org/reference/genre-tv-list.md
// Short-drama trope references: https://www.reelshort.com/ (same date).
export const PROJECT_GENRES = [
    { code: 'drama', label: '剧情' },
    { code: 'romance', label: '爱情' },
    { code: 'comedy', label: '喜剧' },
    { code: 'thriller', label: '惊悚' },
    { code: 'mystery', label: '悬疑 / 推理' },
    { code: 'crime', label: '犯罪' },
    { code: 'action', label: '动作' },
    { code: 'adventure', label: '冒险' },
    { code: 'horror', label: '恐怖' },
    { code: 'sci_fi', label: '科幻' },
    { code: 'fantasy', label: '奇幻' },
    { code: 'historical', label: '历史 / 年代' },
    { code: 'family', label: '家庭' },
    { code: 'coming_of_age', label: '青春成长' },
    { code: 'urban', label: '都市' },
    { code: 'xuanhuan', label: '玄幻' },
    { code: 'wealthy_family', label: '豪门' },
    { code: 'political_intrigue', label: '权谋' },
    { code: 'xianxia', label: '仙侠' },
    { code: 'revenge', label: '复仇 / 逆袭' },
    { code: 'time_travel', label: '穿越 / 重生' },
    { code: 'supernatural', label: '超自然' },
    { code: 'survival', label: '末日 / 生存' },
    { code: 'workplace', label: '职场 / 商战' },
    { code: 'slice_of_life', label: '生活 / 治愈' },
    { code: 'sports', label: '体育 / 竞技' },
    { code: 'musical', label: '音乐 / 歌舞' },
    { code: 'wuxia', label: '武侠' },
    { code: 'war', label: '战争' },
    { code: 'documentary', label: '纪录片' },
    { code: 'western', label: '西部' },
    { code: 'biography', label: '人物传记' },
    { code: 'espionage', label: '谍战' },
    { code: 'legal', label: '律政' },
    { code: 'medical', label: '医疗' },
    { code: 'political', label: '政治' },
    { code: 'social', label: '社会现实' },
    { code: 'rural', label: '乡村' },
    { code: 'disaster', label: '灾难' },
    { code: 'mythology', label: '神话' }
] as const

export type ProjectGenreLabel = (typeof PROJECT_GENRES)[number]['label']

export const DEFAULT_PROJECT_GENRE: ProjectGenreLabel = '剧情'
export const PROJECT_GENRE_LABELS = PROJECT_GENRES.map(genre => genre.label)
export const PROJECT_GENRE_PROMPT = PROJECT_GENRE_LABELS.join('、')

const GENRE_BY_LABEL = new Map<string, ProjectGenreLabel>(PROJECT_GENRES.map(genre => [genre.label.toLocaleLowerCase(), genre.label]))
const GENRE_BY_CODE = new Map<string, ProjectGenreLabel>(PROJECT_GENRES.map(genre => [genre.code, genre.label]))
const LEGACY_GENRE_ALIASES: Record<string, ProjectGenreLabel> = {
    现代: '剧情',
    言情: '爱情',
    古风: '历史 / 年代',
    古装: '历史 / 年代',
    历史: '历史 / 年代',
    民国: '历史 / 年代',
    职场: '职场 / 商战',
    商战: '职场 / 商战',
    复仇: '复仇 / 逆袭',
    逆袭: '复仇 / 逆袭',
    穿越: '穿越 / 重生',
    重生: '穿越 / 重生',
    狼人: '超自然',
    吸血鬼: '超自然',
    末日: '末日 / 生存',
    生存: '末日 / 生存',
    体育: '体育 / 竞技',
    竞技: '体育 / 竞技',
    武俠: '武侠',
    sport: '体育 / 竞技',
    音乐: '音乐 / 歌舞',
    歌舞: '音乐 / 歌舞',
    治愈: '生活 / 治愈',
    校园: '青春成长',
    推理: '悬疑 / 推理',
    suspense: '悬疑 / 推理',
    mystery: '悬疑 / 推理',
    drama: '剧情',
    romance: '爱情',
    comedy: '喜剧',
    thriller: '惊悚',
    crime: '犯罪',
    action: '动作',
    adventure: '冒险',
    horror: '恐怖',
    'sci-fi': '科幻',
    'science fiction': '科幻',
    fantasy: '奇幻',
    historical: '历史 / 年代',
    period: '历史 / 年代',
    family: '家庭',
    teen: '青春成长',
    'coming-of-age': '青春成长',
    rebirth: '穿越 / 重生',
    'time travel': '穿越 / 重生',
    'time-travel': '穿越 / 重生',
    werewolf: '超自然',
    vampire: '超自然',
    paranormal: '超自然',
    apocalypse: '末日 / 生存',
    postapocalyptic: '末日 / 生存',
    'post-apocalyptic': '末日 / 生存',
    business: '职场 / 商战',
    'slice of life': '生活 / 治愈',
    'slice-of-life': '生活 / 治愈',
    music: '音乐 / 歌舞',
    'martial arts': '武侠',
    西部片: '西部',
    西部剧: '西部',
    western: '西部',
    'western film': '西部',
    'western drama': '西部',
    传记: '人物传记',
    biography: '人物传记',
    biopic: '人物传记',
    biographical: '人物传记',
    'family drama': '家庭',
    'sweet romance': '爱情',
    'high fantasy': '奇幻',
    mythology: '神话',
    spy: '谍战',
    espionage: '谍战',
    'spy thriller': '谍战',
    'courtroom drama': '律政',
    'legal drama': '律政',
    'medical drama': '医疗',
    'political drama': '政治',
    'political thriller': '政治',
    'social drama': '社会现实',
    'social realism': '社会现实',
    'rural drama': '乡村',
    'disaster film': '灾难',
    'rags to riches': '复仇 / 逆袭',
    'comeback story': '复仇 / 逆袭'
}

export function canonicalProjectGenreLabel(value: unknown): ProjectGenreLabel | null {
    if (typeof value !== 'string') return null
    const normalized = value.trim().toLocaleLowerCase()
    if (!normalized) return null
    return GENRE_BY_LABEL.get(normalized) ?? GENRE_BY_CODE.get(normalized) ?? LEGACY_GENRE_ALIASES[normalized] ?? null
}
