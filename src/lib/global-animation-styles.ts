import { animationLabelsZh } from '@/i18n/global-animation-labels'
import type { VisualStylePreset } from './novel'

function bilingual(english: string): string {
    return `${animationLabelsZh[english] ?? english} · ${english}`
}

/**
 * A production taxonomy for animation directions. Region is a reference
 * tradition, not a rule about a character's identity or nationality.
 */
export type AnimationRegion = 'japan' | 'korea' | 'china' | 'north-america' | 'europe' | 'south-asia' | 'southeast-asia' | 'latin-america' | 'africa' | 'mena' | 'oceania' | 'global'
export type AnimationMedium = '2d-cel' | '2d-illustration' | 'webtoon' | '3d-animation' | 'stop-motion' | 'paper-handcrafted' | 'painted' | 'print' | 'hybrid'
export type AnimationAudience = 'all-ages' | 'teen' | 'adult'
export type AnimationFormat = 'series' | 'feature' | 'vertical-serial' | 'short' | 'music-video' | 'experimental'

export interface GlobalAnimationStyleMetadata {
    key: string
    label: string
    region: AnimationRegion
    medium: AnimationMedium
    genres: readonly string[]
    audience: AnimationAudience
    formats: readonly AnimationFormat[]
    culturalContext: string
    culturalContextZh?: string
    /** Search references help creators find an original direction, never enter generation prompts. */
    searchTerms?: readonly string[]
    basis: 'tradition' | 'creative-blend'
    previewStyleKey: string
    previewStatus: 'shared-preview' | 'ready'
    preset: VisualStylePreset
}

export const ANIMATION_REGION_FILTERS: readonly { value: AnimationRegion; label: string; description: string }[] = [
    { value: 'japan', label: bilingual('Japan'), description: 'anime production traditions' },
    { value: 'korea', label: bilingual('Korea'), description: 'webtoon and screen drama traditions' },
    { value: 'china', label: bilingual('China'), description: 'guoman, ink and folk craft traditions' },
    { value: 'north-america', label: bilingual('North America'), description: 'comics, television cartoons and CG animation' },
    { value: 'europe', label: bilingual('Europe'), description: 'clear-line, painted and stop-motion traditions' },
    { value: 'south-asia', label: bilingual('South Asia'), description: 'South Asian animation and folk-art references' },
    { value: 'southeast-asia', label: bilingual('Southeast Asia'), description: 'regional urban, mythic and craft blends' },
    { value: 'latin-america', label: bilingual('Latin America'), description: 'graphic, carnival and serial drama directions' },
    { value: 'africa', label: bilingual('Africa'), description: 'contemporary African and Afrofuturist directions' },
    { value: 'mena', label: bilingual('MENA'), description: 'Arabic, Persian and desert visual references' },
    { value: 'oceania', label: bilingual('Oceania'), description: 'Australian and Pacific contemporary animation blends' },
    { value: 'global', label: bilingual('Global blend'), description: 'intentional cross-cultural art direction' }
]

export const ANIMATION_MEDIUM_FILTERS: readonly { value: AnimationMedium; label: string }[] = [
    { value: '2d-cel', label: bilingual('cel animation') },
    { value: '2d-illustration', label: bilingual('illustration') },
    { value: 'webtoon', label: bilingual('webtoon') },
    { value: '3d-animation', label: bilingual('3D animation') },
    { value: 'stop-motion', label: bilingual('stop motion') },
    { value: 'paper-handcrafted', label: bilingual('handcrafted') },
    { value: 'painted', label: bilingual('painted') },
    { value: 'print', label: bilingual('print') },
    { value: 'hybrid', label: bilingual('hybrid') }
]

export const ANIMATION_AUDIENCE_FILTERS: readonly { value: AnimationAudience; label: string }[] = [
    { value: 'all-ages', label: bilingual('all ages') },
    { value: 'teen', label: bilingual('teen') },
    { value: 'adult', label: bilingual('adult') }
]

export const ANIMATION_FORMAT_FILTERS: readonly { value: AnimationFormat; label: string }[] = [
    { value: 'series', label: bilingual('series') },
    { value: 'feature', label: bilingual('feature') },
    { value: 'vertical-serial', label: bilingual('vertical serial') },
    { value: 'short', label: bilingual('short') },
    { value: 'music-video', label: bilingual('music video') },
    { value: 'experimental', label: bilingual('experimental') }
]

function preset(key: string, label: string, hint: string, direction: string, negative = 'text, logo, watermark, accidental live action, inconsistent identity, malformed anatomy'): VisualStylePreset {
    return {
        key,
        label,
        hint,
        previewPrompt: `${direction}, original animated key visual, clear silhouette, intentional composition, no text, no logo`,
        imagePromptPrefix: `${direction}, original animation production design, consistent character identity and scene geography`,
        videoPromptPrefix: `${direction}. Follow authored performance, camera and medium instructions; keep unspecified visual details consistent.`,
        negativePrompt: negative
    }
}

function entry(options: Omit<GlobalAnimationStyleMetadata, 'preset' | 'previewStatus' | 'basis'> & { direction: string; negative?: string; previewScene?: string }): GlobalAnimationStyleMetadata {
    const { direction, negative, previewScene, ...metadata } = options
    const visualPreset = preset(metadata.key, metadata.label, metadata.culturalContext, direction, negative)
    if (previewScene) visualPreset.previewPrompt = `${visualPreset.previewPrompt}, ${previewScene}`
    return {
        ...metadata,
        basis:
            !metadata.key.startsWith('global-') ||
            ['global-na-tv-cartoon', 'global-na-adult-satire', 'global-eu-clear-line', 'global-eu-painted', 'global-eu-stopmotion', 'global-eu-print', 'global-mena-persian'].includes(metadata.key)
                ? 'tradition'
                : 'creative-blend',
        previewStatus: metadata.previewStyleKey === metadata.key ? 'ready' : 'shared-preview',
        preset: visualPreset
    }
}

/**
 * Curated directions cover production traditions found in global animation and
 * comics. They are not popularity rankings and do not copy a named franchise
 * or living artist. New directions reuse bundled medium samples where needed;
 * the preview key stays independent of medium and regional classifications.
 */
export const GLOBAL_ANIMATION_STYLES: readonly GlobalAnimationStyleMetadata[] = [
    entry({
        key: 'ninja-battle-anime',
        label: bilingual('ninja battle anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['action', 'adventure', 'fantasy'],
        audience: 'teen',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Original ninja-inspired battle animation: rivalry, training and team tactics expressed through readable action, inked silhouettes and cel shading.',
        culturalContextZh: '原创忍者热血动画：修行、宿敌与团队战术，强调清晰体术、分层特效和赛璐璐阴影。作品名称仅帮助查找方向。',
        searchTerms: ['火影忍者', '火影', 'Naruto', '忍者', '忍术', '热血', '战斗日漫'],
        previewStyleKey: 'anime',
        direction:
            'original ninja-inspired Japanese 2D battle anime, clean expressive ink contours, bold cel shadows, distinctive original tactical clothing and worldbuilding, readable hand-to-hand choreography, clear anticipation impact and recovery, layered elemental effects that preserve silhouettes'
    }),
    entry({
        key: 'supernatural-battle-anime',
        label: bilingual('supernatural battle anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['action', 'supernatural', 'urban-fantasy'],
        audience: 'teen',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Original urban supernatural action with distinct ability rules, expressive character acting and clear separation between effects and bodies.',
        culturalContextZh: '都市异能与妖怪战斗，先明确能力规则、代价和动作因果，再用动态线条与特效表现冲突。',
        searchTerms: ['咒术回战', 'Jujutsu Kaisen', '死神', 'Bleach', '鬼灭之刃', 'Demon Slayer', '异能', '除魔', '灵能'],
        previewStyleKey: 'anime',
        direction:
            'original urban supernatural battle 2D cel anime, expressive linework, grounded city geography, original supernatural ability designs with consistent visual rules, high-contrast effects separated from readable faces and bodies, physically coherent combat staging'
    }),
    entry({
        key: 'pirate-voyage-anime',
        label: bilingual('pirate voyage anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['adventure', 'action', 'comedy'],
        audience: 'teen',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'An original ocean-adventure direction with a memorable ensemble, expressive shapes, researched ships and coherent island environments.',
        culturalContextZh: '原创航海冒险日漫：夸张而稳定的角色造型、伙伴群像、岛屿文明与船上动作空间。',
        searchTerms: ['海贼王', '航海王', 'One Piece', '海盗', '航海', '伙伴冒险'],
        previewStyleKey: 'anime',
        direction:
            'original Japanese 2D ocean-adventure anime, bold elastic character silhouettes, expressive ensemble acting, original island cultures and practical ship layouts, saturated controlled colors, readable adventurous staging and lively cel animation'
    }),
    entry({
        key: 'isekai-adventure-anime',
        label: bilingual('isekai adventure anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['fantasy', 'adventure', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'vertical-serial'],
        culturalContext: 'An original other-world adventure with coherent magic, social systems and production design; world changes happen through deliberate scene transitions.',
        culturalContextZh: '异世界、穿越与冒险成长。固定魔法体系、服装道具和世界规则，用明确转场交代现实与异世界。',
        searchTerms: ['异世界', '转生', '穿越', 'isekai', 'reincarnation', '魔法冒险'],
        previewStyleKey: 'anime',
        direction:
            'original isekai fantasy 2D anime, clear cel linework, internally consistent magical ecology and social world, distinctive original costumes and architecture, grounded character staging and deliberate transitions between worlds'
    }),
    entry({
        key: 'detective-mystery-anime',
        label: bilingual('detective mystery anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['mystery', 'crime', 'thriller'],
        audience: 'teen',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Clue-led detective animation: preserve evidence placement, eyelines and location geography so visual deductions remain understandable.',
        culturalContextZh: '侦探推理日漫：案件线索、人物目光与空间关系清楚，镜头保留可供观众判断的证据。',
        searchTerms: ['名侦探柯南', 'Detective Conan', '推理日漫', '侦探', '案件'],
        previewStyleKey: 'anime',
        direction:
            'original detective mystery 2D cel anime, precise clue inserts and spatial staging, controlled suspense lighting, legible evidence and character eyelines, restrained expressive acting, consistent locations and prop details'
    }),
    entry({
        key: 'romantic-comedy-anime',
        label: bilingual('romantic comedy anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['romance', 'comedy', 'slice-of-life'],
        audience: 'teen',
        formats: ['series', 'short', 'vertical-serial'],
        culturalContext: 'Character-led romantic comedy using facial acting, social distance, reaction timing and readable everyday locations.',
        culturalContextZh: '恋爱喜剧日漫：用表情、停顿、误会和关系距离组织笑点，保持日常场景与人物造型一致。',
        searchTerms: ['恋爱番', '恋爱喜剧', 'romcom', '日常恋爱', '青春恋爱'],
        previewStyleKey: 'anime',
        direction:
            'original romantic comedy 2D cel anime, appealing identity-specific character design, precise facial reactions and comic pauses, warm everyday environments, coherent eyelines and relationship staging, restrained decorative effects'
    }),
    entry({
        key: 'seinen-dark-fantasy-anime',
        label: bilingual('seinen dark fantasy anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['fantasy', 'action', 'horror'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Mature dark-fantasy animation with moral conflict, dangerous worlds and consequential action. Seinen describes an audience tradition, not a fixed rating.',
        culturalContextZh: '青年向黑暗奇幻：残酷世界、道德困境、背叛与复仇，用阴影、动作后果和压迫构图增强冲击。',
        searchTerms: ['剑风传奇', 'Berserk', '进击的巨人', 'Attack on Titan', '青年漫', '黑暗奇幻', '残酷叙事'],
        previewStyleKey: 'anime',
        direction:
            'original mature dark-fantasy 2D anime, angular ink silhouettes, heavily shaped cel shadows, weathered original armor and architecture, oppressive scale, morally complex adult performances and clearly staged consequential action'
    }),
    entry({
        key: 'psychological-thriller-anime',
        label: bilingual('psychological thriller anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['thriller', 'mystery', 'crime'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Adult psychological suspense conveyed through deception, guilt, fractured trust and controlled visual subjectivity; distinguish imagined events from physical continuity.',
        culturalContextZh: '成人心理惊悚：谎言、罪疚、操控与信任崩塌。利用主观镜头与视线压迫，区分现实事件和幻觉段落。',
        searchTerms: ['死亡笔记', 'Death Note', 'Monster', '心理博弈', '高智商犯罪', '精神悬疑'],
        previewStyleKey: 'anime',
        direction:
            'original adult psychological thriller 2D anime, precise restrained facial performance, controlled negative space, subjective framing tied to the scripted viewpoint, clear visual distinctions for memory and hallucination, cold cel shadows and tense urban geography'
    }),
    entry({
        key: 'josei-relationship-anime',
        label: bilingual('josei relationship anime'),
        region: 'japan',
        medium: '2d-illustration',
        genres: ['romance', 'drama', 'social-drama'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Adult relationship drama exploring desire, fidelity, personal agency and social expectations through nuanced acting and intimate composition.',
        culturalContextZh: '女性向成人情感：欲望、忠诚、婚恋困境与个人选择，以细腻表演、关系张力和亲密构图表达。',
        searchTerms: ['NANA', '娜娜', '女性向', 'josei', '成人恋爱', '婚外情', '都市欲望'],
        previewStyleKey: 'graphic-novel',
        direction:
            'original adult relationship 2D anime illustration, identity-specific adult characters, nuanced emotional acting, intimate but spatially coherent framing, contemporary lived-in interiors, refined linework and restrained cinematic color'
    }),
    entry({
        key: 'gothic-vampire-anime',
        label: bilingual('gothic vampire anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['supernatural', 'romance', 'horror'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Adult gothic romance balancing dangerous attraction, supernatural hierarchy and decadent environments with readable character relationships.',
        culturalContextZh: '成人哥特与吸血鬼恋爱：危险吸引、超自然权力与禁忌关系，用华丽服装、烛光和暗调构图表现。',
        searchTerms: ['吸血鬼', '哥特', 'vampire', 'gothic', '禁忌恋', '危险关系'],
        previewStyleKey: 'anime',
        direction:
            'original adult gothic vampire 2D cel anime, elegant angular silhouettes, coherent period or contemporary gothic wardrobe, candlelit architectural depth, dark jewel palette, dangerous romantic tension conveyed through adult facial performance and proximity'
    }),
    entry({
        key: 'survival-horror-anime',
        label: bilingual('survival horror anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['horror', 'thriller', 'survival'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Adult survival and horror animation with hostile environments, creature threats, escalating choices and physical consequences kept coherent across shots.',
        culturalContextZh: '成人生存恐怖：封闭空间、异变怪物、死亡危机与艰难抉择，镜头保持威胁方位、伤势与行动后果连续。',
        searchTerms: ['生存游戏', '末日', '丧尸', '死亡游戏', 'survival horror', 'zombie', '怪物恐怖'],
        previewStyleKey: 'anime',
        direction:
            'original adult survival horror 2D anime, oppressive environmental design, original creature silhouettes, controlled darkness with readable action geography, escalating threat staging, consistent injuries and material damage when authored'
    }),
    entry({
        key: 'cyberpunk-crime-anime',
        label: bilingual('cyberpunk crime anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['science-fiction', 'crime', 'thriller'],
        audience: 'adult',
        formats: ['series', 'feature', 'vertical-serial'],
        culturalContext: 'Mature cyberpunk crime: corporate power, altered identity and urban inequality expressed through coherent technology and grounded adult drama.',
        culturalContextZh: '成人赛博犯罪：企业控制、身体改造、身份危机与都市黑帮，固定科技规则与霓虹城市空间。',
        searchTerms: ['攻壳机动队', 'Ghost in the Shell', '赛博朋克边缘行者', 'Cyberpunk Edgerunners', '赛博犯罪', '义体'],
        previewStyleKey: 'anime',
        direction:
            'original adult cyberpunk crime 2D cel anime, coherent original cybernetic technology and dense urban architecture, controlled neon accents, hard graphic shadows, grounded adult criminal and political performances, readable city-scale action'
    }),
    entry({
        key: 'adult-bl-webtoon',
        label: bilingual('adult BL webtoon drama'),
        region: 'korea',
        medium: 'webtoon',
        genres: ['romance', 'drama'],
        audience: 'adult',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Adult male-male relationship drama with distinct original identities, mutual agency, social stakes and intimate visual storytelling.',
        culturalContextZh: '成人 BL 条漫情感：成年男性之间的爱情、欲望与关系选择，角色身份、意愿和情绪变化清晰。',
        searchTerms: ['BL', '耽美', '男男', 'boys love', '男男恋爱', '成人条漫'],
        previewStyleKey: 'webtoon',
        direction:
            'original adult BL webtoon drama, clearly adult male romantic leads with distinct identities, refined clean linework, intimate relationship framing, nuanced consensual emotional acting, coherent contemporary environments and stable costume design'
    }),
    entry({
        key: 'adult-gl-webtoon',
        label: bilingual('adult GL webtoon drama'),
        region: 'korea',
        medium: 'webtoon',
        genres: ['romance', 'drama'],
        audience: 'adult',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Adult female-female relationship drama with distinct original identities, mutual agency, social stakes and intimate visual storytelling.',
        culturalContextZh: '成人 GL 条漫情感：成年女性之间的爱情、欲望与关系选择，角色身份、意愿和情绪变化清晰。',
        searchTerms: ['GL', '百合', '女女', 'girls love', '女女恋爱', '成人条漫'],
        previewStyleKey: 'webtoon',
        direction:
            'original adult GL webtoon drama, clearly adult female romantic leads with distinct identities, refined clean linework, intimate relationship framing, nuanced consensual emotional acting, coherent contemporary environments and stable costume design'
    }),
    entry({
        key: 'dark-romance-webtoon',
        label: bilingual('dark romance webtoon'),
        region: 'korea',
        medium: 'webtoon',
        genres: ['romance', 'thriller', 'crime'],
        audience: 'adult',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Adult dark romance involving dangerous secrets, power struggles and desire; preserve each adult character’s agency and the authored consequences.',
        culturalContextZh: '成人暗黑爱情条漫：危险秘密、权力博弈、欲望与背叛，用冷暖光、关系距离和情绪特写构建张力。',
        searchTerms: ['暗黑爱情', 'dark romance', '禁忌关系', '危险爱情', '欲望', '黑帮爱情'],
        previewStyleKey: 'webtoon',
        direction:
            'original adult dark romance webtoon, clearly adult characters with distinct agency, sophisticated contour lines, dramatic warm-cold lighting, tense relationship distance and intimate emotional close-ups, coherent urban crime environments'
    }),
    entry({
        key: 'revenge-thriller-webtoon',
        label: bilingual('revenge thriller webtoon'),
        region: 'korea',
        medium: 'webtoon',
        genres: ['thriller', 'crime', 'revenge'],
        audience: 'adult',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Adult revenge webtoon using betrayal, social hierarchy and escalating retaliation with clear causal staging and distinct character motives.',
        culturalContextZh: '成人复仇惊悚条漫：阶层压迫、背叛和反击，清楚表现人物动机、证据、权力变化与报复代价。',
        searchTerms: ['复仇漫', '重生复仇', 'revenge webtoon', '成人悬疑', '黑帮条漫'],
        previewStyleKey: 'webtoon',
        direction:
            'original adult revenge thriller webtoon, crisp weighted contours, strong vertical composition adapted to single camera views, layered power-relationship staging, precise adult facial acting, coherent evidence details and restrained high-contrast urban color'
    }),
    entry({
        key: 'global-oceania-australia',
        label: bilingual('Australian everyday cartoon'),
        region: 'oceania',
        medium: '2d-illustration',
        genres: ['comedy', 'family'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'Contemporary Australian everyday comedy is a regional creative blend, not one national visual style. Specify the city, community and environment.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Australian everyday 2D cartoon blend, economical shape language, dry comic timing, researched suburban or regional settings and expressive family staging'
    }),
    entry({
        key: 'global-oceania-pacific',
        label: bilingual('Pacific contemporary 3D'),
        region: 'oceania',
        medium: '3d-animation',
        genres: ['family', 'adventure'],
        audience: 'all-ages',
        formats: ['feature', 'series'],
        culturalContext: 'A contemporary Pacific creative blend: select a specific island community, language and research set. Do not invent pan-Pacific costume or copy sacred motifs.',
        previewStyleKey: 'western-3d',
        direction: 'original contemporary Pacific 3D animation blend, island-specific architecture and ecology, original age-appropriate character designs, tactile materials and warm natural light'
    }),
    entry({
        key: 'global-na-adult-satire',
        label: bilingual('North American adult animation'),
        region: 'north-america',
        medium: '2d-illustration',
        genres: ['comedy', 'social-drama'],
        audience: 'adult',
        formats: ['series', 'short'],
        culturalContext: 'Adult animation is an audience and storytelling direction, not a synonym for explicit material. Use original satirical characters and coherent limited-animation acting.',
        previewStyleKey: 'graphic-novel',
        direction: 'original North American 2D adult satirical animation, simplified graphic shapes, precise dialogue acting, controlled comic timing and contemporary social settings'
    }),
    entry({
        key: 'global-round-face-meme-comedy',
        label: bilingual('Round-face meme comedy'),
        region: 'global',
        medium: '2d-illustration',
        genres: ['comedy', 'slice-of-life'],
        audience: 'all-ages',
        formats: ['short', 'vertical-serial', 'series'],
        culturalContext:
            'Original round-face internet cartoon comedy: an everyday setup, one absurd change, a readable reaction and a final visual reversal. Keep one comic beat per shot, stable character designs and deliberate pauses.',
        culturalContextZh: '原创圆脸表情包喜剧：日常铺垫、异常变化、人物反应与视觉反转。每镜推进一个笑点，用眼神、眉毛、嘴形与短暂停顿表演，保持人物造型与道具连续。',
        searchTerms: ['圆脸', '表情包', '沙雕', '荒诞', '反转', '搞笑', '日常喜剧', 'round face', 'meme', 'deadpan', 'absurd comedy'],
        previewStyleKey: 'graphic-novel',
        previewScene:
            'one single office scene with exactly two original adult cartoon characters: a small-bodied employee with a large gray-white round face, short asymmetrical dark hair and a teal sweatshirt sits at a desk with a dark monitor; a taller round-faced supervisor in an ochre jacket holds its disconnected power plug beside the desk; the employee gives an embarrassed sideways glance and the supervisor raises one eyebrow; full readable bodies and hands, colorful teal-and-peach office background, portrait composition, no panels or speech bubbles',
        direction:
            'original 2D round-face meme cartoon comedy, bold clean black outlines of consistent weight, large gray-white circular faces, oversized half-lidded eyes, simplified small bodies and hands, identity-specific hairstyles and colored clothing, flat color fills with minimal cel shadows, colorful clearly drawn everyday backgrounds, stable head-to-body ratios and facial landmarks, expressive eyes brows and mouth shapes, economical pose-to-pose acting with brief deadpan holds and readable reactions, preserve authored setting cast and story',
        negative:
            'text, speech bubbles, logo, watermark, accidental live action, 3D rendering, photographic skin, glossy volumetric shading, realistic human proportions, inconsistent identity, malformed anatomy'
    }),
    entry({
        key: 'global-eu-auteur',
        label: bilingual('European independent animation'),
        region: 'europe',
        medium: '2d-illustration',
        genres: ['drama', 'experimental'],
        audience: 'adult',
        formats: ['feature', 'short', 'experimental'],
        culturalContext: 'An independent-production direction spanning distinct European traditions; select a concrete medium and cultural research set rather than a single European look.',
        previewStyleKey: 'graphic-novel',
        direction: 'original European independent 2D animation, expressive personal shape language, deliberate negative space, subtle acting and carefully limited graphic color'
    }),
    entry({
        key: 'retro-anime',
        label: bilingual('retro cel animation'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['science-fiction', 'adventure'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: '1980s–1990s cel production texture, analog color and deliberate frame timing.',
        previewStyleKey: 'retro-anime',
        direction: 'retro anime cel animation, analog color texture, strong graphic shadows and economical pose-to-pose motion'
    }),
    entry({
        key: 'q-version',
        label: bilingual('chibi animation'),
        region: 'global',
        medium: '2d-cel',
        genres: ['comedy', 'family'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'Super-deformed proportions are a character-design convention, independent of nationality or audience rating.',
        previewStyleKey: 'q-version',
        direction: 'original chibi 2D animation, coherent super-deformed proportions, simple readable silhouettes and expressive comic acting'
    }),
    entry({
        key: 'fantasy-anime',
        label: bilingual('fantasy anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['fantasy', 'adventure'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'Fantasy is a genre layered on cel animation; maintain an original world and coherent design rules.',
        previewStyleKey: 'fantasy-anime',
        direction: 'original fantasy anime, clean cel linework, coherent magical production design, deliberate color scripting and readable action'
    }),
    entry({
        key: 'noir-anime',
        label: bilingual('noir anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['thriller', 'mystery'],
        audience: 'adult',
        formats: ['series', 'short'],
        culturalContext: 'Noir is a lighting and genre direction, not an audience rating.',
        previewStyleKey: 'noir-anime',
        direction: 'original noir anime, stable 2D cel animation, selective hard shadows, restrained palette and psychologically precise staging'
    }),
    entry({
        key: 'lyrical-sky-anime',
        label: bilingual('lyrical sky animation'),
        region: 'japan',
        medium: '2d-illustration',
        genres: ['drama', 'romance'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'Environment-led animated drama using sky light and distance to support emotion.',
        previewStyleKey: 'lyrical-sky-anime',
        direction: 'original lyrical 2D anime, atmospheric sky gradients, layered environmental depth, restrained acting and deliberate light transitions'
    }),
    entry({
        key: 'sports-anime',
        label: bilingual('sports anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['sports', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'Sports is a genre: preserve anatomy, field geography and complete action cause and effect.',
        previewStyleKey: 'sports-anime',
        direction: 'original 2D sports anime, physically readable athletic poses, stable field geography and clear anticipation action and recovery'
    }),
    entry({
        key: 'magical-heroine-anime',
        label: bilingual('magical heroine anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['fantasy', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'A genre tradition using original transformation motifs and age-appropriate character design.',
        previewStyleKey: 'magical-heroine-anime',
        direction: 'original magical heroine cel animation, consistent costume silhouettes, symbolic light motifs and readable character performance'
    }),
    entry({
        key: 'claymation',
        label: bilingual('clay stop motion'),
        region: 'global',
        medium: 'stop-motion',
        genres: ['comedy', 'family'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'Clay is the material; stop motion is the production method.',
        previewStyleKey: 'claymation',
        direction: 'original handmade clay stop-motion animation, tactile clay surface, practical miniature sets and intentional frame-by-frame acting'
    }),
    entry({
        key: 'anime',
        label: bilingual('Japanese cel animation'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['drama', 'adventure'],
        audience: 'teen',
        formats: ['series', 'feature'],
        culturalContext: 'Japanese cel-animation grammar: limited animation, held poses, graphic lighting and clean layout.',
        previewStyleKey: 'anime',
        direction: 'Japanese cel animation, clean ink lines, flat layered shadows, expressive pose timing and carefully staged backgrounds'
    }),
    entry({
        key: 'anime-film',
        label: bilingual('Japanese animation film language'),
        region: 'japan',
        medium: '2d-illustration',
        genres: ['drama', 'fantasy'],
        audience: 'all-ages',
        formats: ['feature', 'short'],
        culturalContext: 'Feature-animation staging with environmental detail, restrained acting and cinematic light.',
        previewStyleKey: 'anime-film',
        direction: 'Japanese animated feature film language, richly observed environments, quiet acting beats, hand-drawn line rhythm and cinematic color design'
    }),
    entry({
        key: 'shoujo-manga',
        label: bilingual('shōjo manga direction'),
        region: 'japan',
        medium: '2d-illustration',
        genres: ['romance', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'vertical-serial'],
        culturalContext: 'A demographic and layout tradition, not a rendering medium: emotional close-ups, symbolic transitions and lyrical space.',
        previewStyleKey: 'shoujo-manga',
        direction: 'shōjo manga-inspired visual direction, delicate line hierarchy, emotional close-ups, airy symbolic overlays and elegant screen transitions'
    }),
    entry({
        key: 'shonen-action',
        label: bilingual('shōnen action direction'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['action', 'adventure'],
        audience: 'teen',
        formats: ['series', 'vertical-serial'],
        culturalContext: 'A demographic and storytelling tradition: readable action beats, escalation and strong silhouettes.',
        previewStyleKey: 'shonen-action',
        direction: 'shōnen action visual direction, bold silhouettes, dynamic speed lines used sparingly, readable impact poses and escalating camera energy'
    }),
    entry({
        key: 'mecha-anime',
        label: bilingual('mecha anime'),
        region: 'japan',
        medium: '2d-cel',
        genres: ['science-fiction', 'action'],
        audience: 'teen',
        formats: ['series', 'feature'],
        culturalContext: 'Mechanical design and human-scale cockpit staging; use original machines.',
        previewStyleKey: 'mecha-anime',
        direction: 'original mecha animation, engineered silhouettes, readable joints and cockpits, cel-shaded metal, human-scale staging and controlled mechanical motion'
    }),
    entry({
        key: 'webtoon',
        label: bilingual('Korean webtoon drama'),
        region: 'korea',
        medium: 'webtoon',
        genres: ['romance', 'thriller'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Vertical-scroll storytelling with long panels, emotional close-ups, gradients and mobile-first pacing.',
        previewStyleKey: 'webtoon',
        direction: 'Korean webtoon visual direction, vertical-scroll composition, clean digital linework, gradient lighting, expressive close-ups and strong mobile thumbnail readability'
    }),
    entry({
        key: 'global-kr-drama',
        label: bilingual('Korean clean drama illustration'),
        region: 'korea',
        medium: '2d-illustration',
        genres: ['romance', 'slice-of-life'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Contemporary Korean illustration direction with clean shapes and controlled drama lighting.',
        previewStyleKey: 'graphic-novel',
        direction: 'contemporary Korean clean illustration, polished shape design, soft controlled gradients, fashion-aware wardrobe and intimate drama blocking'
    }),
    entry({
        key: 'cn-3d',
        label: bilingual('Chinese 3D animation'),
        region: 'china',
        medium: '3d-animation',
        genres: ['fantasy', 'adventure'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'Chinese 3D animation production direction; specify period, mythology and costume research per project.',
        previewStyleKey: 'cn-3d',
        direction: 'Chinese 3D animation direction, original stylized characters, sculpted forms, cinematic volumetric light and researched costume and environment details'
    }),
    entry({
        key: 'chinese-ink',
        label: bilingual('Chinese ink and gongbi'),
        region: 'china',
        medium: 'painted',
        genres: ['myth', 'poetry'],
        audience: 'all-ages',
        formats: ['short', 'feature'],
        culturalContext: 'Ink wash, gongbi detail, paper response and deliberate negative space.',
        previewStyleKey: 'chinese-ink',
        direction: 'Chinese ink-wash and gongbi animation, controlled brush rhythm, mineral color accents, paper texture, atmospheric negative space and graceful motion'
    }),
    entry({
        key: 'paper-cutout',
        label: bilingual('Chinese paper and shadow craft'),
        region: 'china',
        medium: 'paper-handcrafted',
        genres: ['folklore', 'family'],
        audience: 'all-ages',
        formats: ['short', 'series'],
        culturalContext: 'Paper-cut, shadow-play and handcrafted stage references; keep materials visibly tactile.',
        previewStyleKey: 'paper-cutout',
        direction: 'Chinese paper-cut and shadow-theatre inspired animation, layered cut-paper silhouettes, visible fibers, theatrical light and articulated planar motion'
    }),
    entry({
        key: 'graphic-novel',
        label: bilingual('North American comic-book'),
        region: 'north-america',
        medium: '2d-illustration',
        genres: ['action', 'superhero'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'Panel-informed composition, inked contours and graphic color; do not copy a known character or franchise.',
        previewStyleKey: 'graphic-novel',
        direction: 'original North American comic-book visual direction, confident ink contours, graphic color blocks, cinematic panel-like staging and readable action silhouettes'
    }),
    entry({
        key: 'global-na-tv-cartoon',
        label: bilingual('North American television cartoon'),
        region: 'north-america',
        medium: '2d-illustration',
        genres: ['comedy', 'family'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'Economical shapes, clear poses and rhythmic limited animation for episodic storytelling.',
        previewStyleKey: 'graphic-novel',
        direction: 'original North American television cartoon direction, simple shape language, elastic but readable poses, crisp silhouettes and rhythmic limited animation'
    }),
    entry({
        key: 'western-3d',
        label: bilingual('stylized 3D family animation'),
        region: 'north-america',
        medium: '3d-animation',
        genres: ['family', 'comedy'],
        audience: 'all-ages',
        formats: ['feature', 'series'],
        culturalContext: 'Warm original family animation with believable age-appropriate proportions.',
        previewStyleKey: 'western-3d',
        direction: 'original stylized 3D family animation, tactile surfaces, believable age-appropriate proportions, expressive eyes, warm cinematic lighting and readable staging'
    }),
    entry({
        key: 'global-eu-clear-line',
        label: bilingual('Franco-Belgian clear line'),
        region: 'europe',
        medium: '2d-illustration',
        genres: ['adventure', 'mystery'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'Clear-line contour, evenly weighted outlines and carefully designed architectural backgrounds.',
        previewStyleKey: 'graphic-novel',
        direction: 'Franco-Belgian clear-line inspired direction, even clean contours, flat color fields, precise architecture, readable props and balanced page-like composition'
    }),
    entry({
        key: 'global-eu-painted',
        label: bilingual('European painterly animation'),
        region: 'europe',
        medium: 'painted',
        genres: ['drama', 'fantasy'],
        audience: 'adult',
        formats: ['feature', 'short'],
        culturalContext: 'Painterly movement, visible brushwork and mood-led color design.',
        previewStyleKey: 'watercolor',
        direction: 'European painterly animation, visible brushwork, layered pigment, atmospheric transitions and expressive light with a hand-painted surface'
    }),
    entry({
        key: 'global-eu-stopmotion',
        label: bilingual('Central European stop motion'),
        region: 'europe',
        medium: 'stop-motion',
        genres: ['folklore', 'dark-comedy'],
        audience: 'adult',
        formats: ['short', 'feature'],
        culturalContext: 'Handmade puppet or miniature staging with deliberate frame-by-frame motion; original characters only.',
        previewStyleKey: 'claymation',
        direction: 'Central European puppet and stop-motion direction, handmade puppet miniature sets, tactile materials, deliberate frame-by-frame acting and slightly uncanny folk atmosphere'
    }),
    entry({
        key: 'global-eu-print',
        label: bilingual('European print illustration'),
        region: 'europe',
        medium: 'print',
        genres: ['historical', 'poetry'],
        audience: 'all-ages',
        formats: ['short', 'music-video'],
        culturalContext: 'Linocut, risograph or poster-print texture selected explicitly for the project.',
        previewStyleKey: 'graphic-novel',
        direction: 'European printmaking animation, carved line texture, limited ink palette, registration variation and bold graphic silhouettes'
    }),
    entry({
        key: 'global-sa-indian-2d',
        label: bilingual('Indian 2D animation direction'),
        region: 'south-asia',
        medium: '2d-illustration',
        genres: ['myth', 'family'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'Indian animation direction with researched regional costume, architecture and performance; India is visually diverse.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Indian 2D animation direction, rhythmic gesture, researched regional costume and architecture, saturated but controlled palette and clear storytelling silhouettes'
    }),
    entry({
        key: 'global-sa-folk',
        label: bilingual('South Asian folk-art blend'),
        region: 'south-asia',
        medium: '2d-illustration',
        genres: ['folklore', 'music'],
        audience: 'all-ages',
        formats: ['short', 'music-video'],
        culturalContext: 'A declared blend drawing from regional folk-art geometry; name the specific source tradition in the brief.',
        previewStyleKey: 'graphic-novel',
        direction:
            'South Asian folk-art inspired animation, intentional geometric patterning, flat layered color, rhythmic ornament and region-specific material details without collapsing distinct traditions'
    }),
    entry({
        key: 'global-sa-3d',
        label: bilingual('South Asian 3D family'),
        region: 'south-asia',
        medium: '3d-animation',
        genres: ['family', 'adventure'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'Stylized 3D production with regional research and original character design.',
        previewStyleKey: 'western-3d',
        direction: 'original South Asian 3D animation, expressive stylized forms, researched local settings and textiles, warm family staging and physically coherent motion'
    }),
    entry({
        key: 'global-sea-indonesia',
        label: bilingual('Indonesian blend'),
        region: 'southeast-asia',
        medium: '2d-illustration',
        genres: ['urban-fantasy', 'folklore'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'A regional blend: specify Indonesian language, island setting and local visual references instead of a generic Southeast Asian label.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Indonesian urban-folklore animation blend, tropical street detail, graphic digital linework, researched local textiles and respectful supernatural motifs'
    }),
    entry({
        key: 'global-sea-thai',
        label: bilingual('Thai supernatural drama'),
        region: 'southeast-asia',
        medium: '2d-illustration',
        genres: ['supernatural', 'romance'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Thai contemporary drama and folklore references with location-specific research.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Thai supernatural drama animation, humid night color, expressive character acting, researched urban and ritual details and controlled eerie atmosphere'
    }),
    entry({
        key: 'global-sea-philippines',
        label: bilingual('Filipino graphic drama'),
        region: 'southeast-asia',
        medium: '2d-illustration',
        genres: ['family', 'social-drama'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Filipino graphic storytelling direction; select language, city and community context explicitly.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Filipino graphic-drama direction, strong ink silhouettes, tropical city light, lived-in community spaces and emotionally direct staging'
    }),
    entry({
        key: 'global-sea-malaysia',
        label: bilingual('Malaysian urban blend'),
        region: 'southeast-asia',
        medium: 'hybrid',
        genres: ['comedy', 'fantasy'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'A multicultural Malaysian production direction; specify the languages and communities represented.',
        previewStyleKey: 'anime-film',
        direction: 'original Malaysian multicultural animation blend, crisp graphic forms, tropical architecture, layered languages and respectful everyday community detail'
    }),
    entry({
        key: 'global-la-mexico',
        label: bilingual('Mexican folklore fantasy'),
        region: 'latin-america',
        medium: '2d-illustration',
        genres: ['folklore', 'family'],
        audience: 'all-ages',
        formats: ['feature', 'series'],
        culturalContext: 'Mexican visual references require specific regional and community research; avoid treating one motif as the whole culture.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Mexican folklore-fantasy animation, vivid graphic color, specific researched regional motifs, expressive silhouettes and warm family storytelling'
    }),
    entry({
        key: 'global-la-brazil',
        label: bilingual('Brazilian urban music'),
        region: 'latin-america',
        medium: '2d-illustration',
        genres: ['music', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'music-video'],
        culturalContext: 'Brazilian urban and musical direction with city-specific research and original characters.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Brazilian urban music animation, rhythmic graphic shapes, city-specific textures, expressive movement and saturated daylight color'
    }),
    entry({
        key: 'global-la-serial',
        label: bilingual('Latin American serial drama'),
        region: 'latin-america',
        medium: '2d-illustration',
        genres: ['romance', 'social-drama'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'Serial melodrama is a format and genre direction, not a single national art style.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Latin American serial-drama illustration, expressive close-ups, bold emotional color contrast, clear relationship blocking and city-specific production design'
    }),
    entry({
        key: 'global-africa-west',
        label: bilingual('West African contemporary'),
        region: 'africa',
        medium: '2d-illustration',
        genres: ['family', 'adventure'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'West African contemporary direction with local research, language and community specificity.',
        previewStyleKey: 'graphic-novel',
        direction: 'original West African contemporary animation, confident graphic shapes, researched textiles and architecture, lively gesture and community-centered staging'
    }),
    entry({
        key: 'global-africa-east',
        label: bilingual('East African contemporary'),
        region: 'africa',
        medium: '2d-illustration',
        genres: ['social-drama', 'coming-of-age'],
        audience: 'teen',
        formats: ['series', 'short'],
        culturalContext: 'East African contemporary direction; choose a specific city, language and visual research set.',
        previewStyleKey: 'graphic-novel',
        direction: 'original East African contemporary animation, clear digital linework, city and landscape specificity, natural color and grounded human performance'
    }),
    entry({
        key: 'global-africa-future',
        label: bilingual('Afrofuturist animation'),
        region: 'africa',
        medium: '3d-animation',
        genres: ['science-fiction', 'adventure'],
        audience: 'teen',
        formats: ['feature', 'series'],
        culturalContext: 'Afrofuturism is a broad speculative field; define the creator’s chosen culture and future premise.',
        previewStyleKey: 'western-3d',
        direction: 'original Afrofuturist animation, future-facing African design language, researched cultural details, bold silhouette engineering and luminous but coherent production design'
    }),
    entry({
        key: 'global-mena-arabic',
        label: bilingual('Arabic illustrative animation'),
        region: 'mena',
        medium: '2d-illustration',
        genres: ['folklore', 'adventure'],
        audience: 'all-ages',
        formats: ['series', 'feature'],
        culturalContext: 'Arabic-speaking regions are diverse; specify country, dialect, era and material references.',
        previewStyleKey: 'graphic-novel',
        direction: 'original Arabic illustrative animation, decorative geometry, architectural specificity, warm night palette and researched regional details without generic exoticism'
    }),
    entry({
        key: 'global-mena-persian',
        label: bilingual('Persian miniature inspired'),
        region: 'mena',
        medium: 'painted',
        genres: ['poetry', 'myth'],
        audience: 'all-ages',
        formats: ['short', 'feature'],
        culturalContext: 'Persian miniature is a historical visual reference; cite the chosen period and avoid copying a particular artwork.',
        previewStyleKey: 'watercolor',
        direction: 'Persian miniature inspired animation, intricate flat perspective, jewel-like color, ornamental line and deliberate historical research, adapted into original motion design'
    }),
    entry({
        key: 'global-mena-desert',
        label: bilingual('MENA desert modern fantasy'),
        region: 'mena',
        medium: '2d-illustration',
        genres: ['fantasy', 'romance'],
        audience: 'teen',
        formats: ['vertical-serial', 'series'],
        culturalContext: 'A modern regional blend; specify the country, city and lived-in contemporary details.',
        previewStyleKey: 'graphic-novel',
        direction: 'original contemporary MENA fantasy, modern city and desert ecology, restrained ornament, specific local architecture and cinematic dusk light'
    }),
    entry({
        key: 'global-hybrid-ink-cel',
        label: bilingual('global ink-cel hybrid'),
        region: 'global',
        medium: 'hybrid',
        genres: ['fantasy', 'poetry'],
        audience: 'all-ages',
        formats: ['series', 'short'],
        culturalContext: 'A declared cross-cultural blend; name the visual sources and keep each reference respectful and specific.',
        previewStyleKey: 'anime-film',
        direction: 'original global hybrid combining controlled ink texture with cel-shaded animation, clear line hierarchy, limited palette and cinematic staging'
    }),
    entry({
        key: 'global-hybrid-paper-3d',
        label: bilingual('paper and 3D hybrid'),
        region: 'global',
        medium: 'hybrid',
        genres: ['family', 'experimental'],
        audience: 'all-ages',
        formats: ['short', 'music-video'],
        culturalContext: 'Material contrast is the organizing principle; preserve paper edges while using 3D camera space.',
        previewStyleKey: 'anime-film',
        direction: 'original paper-and-3D hybrid animation, visible cut edges and fibers, dimensional camera movement, layered shadows and tactile handmade surfaces'
    })
]

export const GLOBAL_ANIMATION_STYLE_KEYS = GLOBAL_ANIMATION_STYLES.map(style => style.key) as readonly string[]
export const GLOBAL_ANIMATION_STYLE_PRESETS = GLOBAL_ANIMATION_STYLES.map(style => style.preset)

export function getGlobalAnimationStyle(key: string | undefined): GlobalAnimationStyleMetadata | undefined {
    return GLOBAL_ANIMATION_STYLES.find(style => style.key === key)
}

export function getGlobalAnimationStylePreviewKey(key: string | undefined): string | undefined {
    return getGlobalAnimationStyle(key)?.previewStyleKey
}

export function listGlobalAnimationStyles(filters: Partial<Pick<GlobalAnimationStyleMetadata, 'region' | 'medium' | 'audience' | 'formats'>> = {}): GlobalAnimationStyleMetadata[] {
    return GLOBAL_ANIMATION_STYLES.filter(style => {
        if (filters.region && style.region !== filters.region) return false
        if (filters.medium && style.medium !== filters.medium) return false
        if (filters.audience && style.audience !== filters.audience) return false
        if (filters.formats && !filters.formats.some(format => style.formats.includes(format))) return false
        return true
    })
}

export function animationStyleLabel(label: string, locale: string): string {
    const parts = label.split(/ · | \/ /)
    return locale === 'zh' ? parts[0] : (parts[1] ?? parts[0])
}
