const ANIME_STYLE_RECIPE_VERSION = 1 as const

type AnimeStyleRecipeText = { en: string; zh: string }
type AnimeStyleRecipe = {
    version: typeof ANIME_STYLE_RECIPE_VERSION
    visualDirection: AnimeStyleRecipeText
    recipeExtras: AnimeStyleRecipeText
}

function recipe(visualEn: string, visualZh: string, extrasEn: string, extrasZh: string): AnimeStyleRecipe {
    return { version: ANIME_STYLE_RECIPE_VERSION, visualDirection: { en: visualEn, zh: visualZh }, recipeExtras: { en: extrasEn, zh: extrasZh } }
}

/**
 * Anime-only adoption descriptions, manually separated from each catalog recipe.
 * Visual directions describe appearance without assigning a story, location,
 * nationality, cast or production workflow. Extras disclose the additional
 * subject, staging and motion direction in the existing complete recipe.
 * Material descriptions are appearances, not editable physical/3D projects.
 * Keep the shared catalog prefixes unchanged for existing drafts and drama.
 */
const recipes: Record<string, AnimeStyleRecipe> = {
    'ninja-battle-anime': recipe(
        '2D cel-style illustration, clean expressive ink contours, bold flat shadows and clearly separated visual layers',
        '二维赛璐璐观感，清晰而富有表现力的墨线轮廓、分明的平涂阴影与清楚的画面层次',
        'Ninja-inspired worldbuilding and tactical clothing; hand-to-hand combat with anticipation, impact and recovery; layered elemental effects.',
        '忍者世界与战术服装；包含预备、打击和收势的体术编排；分层元素特效。'
    ),
    'supernatural-battle-anime': recipe(
        '2D cel-style illustration, expressive linework, strong light-dark separation and readable faces and silhouettes',
        '二维赛璐璐观感，富有表现力的线条、鲜明的明暗分区与清楚的人脸和剪影',
        'Urban supernatural battles, city geography, original ability rules and physically coherent combat staging.',
        '都市超自然战斗、城市空间、原创能力规则与符合动作因果的战斗调度。'
    ),
    'pirate-voyage-anime': recipe(
        '2D cel-style illustration, bold elastic silhouettes, expressive shapes and saturated but controlled colors',
        '二维赛璐璐观感，大胆而有弹性的剪影、富有表现力的造型与饱和但受控的色彩',
        'Ocean adventure, ensemble acting, original island cultures and practical ship layouts; lively adventure performance.',
        '航海冒险、群像表演、原创岛屿文化与实用船舶布局；活泼的冒险动作。'
    ),
    'isekai-adventure-anime': recipe(
        '2D cel-style illustration, clear ink linework, flat layered shading and legible spatial composition',
        '二维赛璐璐观感，清晰墨线、平涂分层阴影与易读的空间构图',
        'An other-world fantasy, magical ecology and social systems, distinctive costumes and architecture, and transitions between worlds.',
        '异世界奇幻、魔法生态与社会体系、独特服装和建筑，以及世界之间的转场。'
    ),
    'detective-mystery-anime': recipe(
        '2D cel-style illustration, precise spatial composition, controlled directional light and clearly rendered small details',
        '二维赛璐璐观感，精确的空间构图、受控的方向光与清楚的小细节',
        'A detective mystery, clue inserts, evidence placement, consistent locations and props, and restrained character acting.',
        '侦探推理题材、线索特写、证据位置、连贯的地点和道具，以及克制的人物表演。'
    ),
    'romantic-comedy-anime': recipe(
        '2D cel-style illustration, expressive facial shapes, warm controlled color and restrained decorative accents',
        '二维赛璐璐观感，表情鲜明的造型、温暖受控的色彩与适量装饰细节',
        'Romantic comedy, warm everyday locations, relationship staging, facial reaction timing and comic pauses.',
        '恋爱喜剧、温暖的日常场景、人物关系调度、表情反应节奏与喜剧停顿。'
    ),
    'seinen-dark-fantasy-anime': recipe(
        '2D cel-style illustration, angular ink silhouettes, strongly shaped shadows and dramatic scale contrast',
        '二维赛璐璐观感，棱角墨线剪影、轮廓分明的阴影与强烈尺度对比',
        'Mature dark fantasy, weathered armor and architecture, oppressive environments, morally complex adult performances and consequential action.',
        '成人黑暗奇幻、风化铠甲与建筑、压迫环境、复杂的成年人表演和有后果的动作。'
    ),
    'psychological-thriller-anime': recipe(
        '2D cel-style illustration, controlled negative space, precise facial detail, cold flat shadows and subjective framing',
        '二维赛璐璐观感，受控留白、精细表情、冷调平涂阴影与主观视角构图',
        'Adult psychological suspense and tense urban settings; restrained acting and distinct treatments for memories and hallucinations.',
        '成人心理悬疑与紧张的都市场景；克制表演，以及对记忆和幻觉的不同处理。'
    ),
    'josei-relationship-anime': recipe(
        '2D illustration, refined linework, restrained cinematic color and close, spatially coherent framing',
        '二维插画观感，精致线条、克制的电影感色彩与亲近且空间清楚的构图',
        'Adult relationship drama, distinct adult characters, nuanced emotional acting and contemporary lived-in interiors.',
        '成人情感剧、身份明确的成年角色、细腻情绪表演与当代生活室内空间。'
    ),
    'gothic-vampire-anime': recipe(
        '2D cel-style illustration, elegant angular silhouettes, deep layered light and shadow, and a dark jewel-toned palette',
        '二维赛璐璐观感，优雅的棱角剪影、层次深的明暗与深色宝石色调',
        'Adult gothic vampire romance, period or contemporary gothic clothing, candlelit architecture and dangerous romantic proximity.',
        '成人哥特吸血鬼爱情、古典或当代哥特服装、烛光建筑与带有危险吸引的人物距离。'
    ),
    'survival-horror-anime': recipe(
        '2D illustration, controlled dark tones, readable silhouettes within shadows and strong foreground-background separation',
        '二维插画观感，受控暗调、暗处仍可辨的剪影与清晰前后景分离',
        'Adult survival horror, oppressive environments, creature designs and escalating threats; continuity of authored injuries and damage.',
        '成人生存恐怖、压迫环境、怪物设计与逐步升级的威胁；保持作者写定的伤势和损坏连续。'
    ),
    'cyberpunk-crime-anime': recipe(
        '2D cel-style illustration, controlled neon accents, hard graphic shadows and dense but legible visual layering',
        '二维赛璐璐观感，受控霓虹点色、硬朗图形阴影与密集但易读的画面层次',
        'Adult cyberpunk crime, cybernetic technology, dense urban architecture, criminal and political drama, and city-scale action.',
        '成人赛博犯罪、义体科技、密集城市建筑、犯罪与政治戏剧，以及城市尺度的动作。'
    ),
    'adult-bl-webtoon': recipe(
        '2D digital illustration, refined clean linework, detailed faces and close framing with clear spatial relationships',
        '二维数字插画观感，精致干净的线条、细腻面部与空间关系清楚的近景构图',
        'Adult male-male romance, clearly adult male leads, consensual emotional acting, contemporary environments and stable costume design.',
        '成年男性之间的爱情、明确成年的男主角、双方有意愿的情感表演、当代环境与连贯服装设计。'
    ),
    'adult-gl-webtoon': recipe(
        '2D digital illustration, refined clean linework, detailed faces and close framing with clear spatial relationships',
        '二维数字插画观感，精致干净的线条、细腻面部与空间关系清楚的近景构图',
        'Adult female-female romance, clearly adult female leads, consensual emotional acting, contemporary environments and stable costume design.',
        '成年女性之间的爱情、明确成年的女主角、双方有意愿的情感表演、当代环境与连贯服装设计。'
    ),
    'dark-romance-webtoon': recipe(
        '2D digital illustration, sophisticated contour lines, dramatic warm-cold lighting contrast and detailed close framing',
        '二维数字插画观感，精致轮廓线、强烈冷暖光对比与细腻近景构图',
        'Adult dark romance, distinct adult characters, tense relationship distance, emotional acting and urban crime environments.',
        '成人暗黑爱情、身份明确的成年人物、紧张的关系距离、情绪表演与都市犯罪环境。'
    ),
    'revenge-thriller-webtoon': recipe(
        '2D digital illustration, crisp weighted contours, restrained high-contrast color and strong single-view vertical composition',
        '二维数字插画观感，清晰且有粗细变化的轮廓、克制的高对比色彩与单视角纵向构图',
        'Adult revenge suspense, power relationships, precise adult acting, evidence details and urban settings.',
        '成人复仇悬疑、权力关系、精确的成年人表演、证据细节与都市场景。'
    ),
    'global-oceania-australia': recipe(
        '2D cartoon illustration, economical shape language and clear expressive silhouettes',
        '二维卡通插画观感，简练的造型语言与清楚而有表现力的剪影',
        'Australian everyday settings, researched suburban or regional locations, family staging and dry comic timing.',
        '澳大利亚日常场景、经研究的郊区或地区环境、家庭人物调度与冷幽默节奏。'
    ),
    'global-oceania-pacific': recipe(
        'Stylized 3D appearance, tactile surface materials and warm natural light',
        '风格化三维观感、有触感的表面材质与温暖自然光',
        'Contemporary Pacific settings, island-specific architecture and ecology, and age-appropriate original character designs.',
        '当代太平洋场景、具体岛屿的建筑与生态，以及符合角色年龄的原创造型。'
    ),
    'global-na-adult-satire': recipe(
        '2D cartoon illustration, simplified graphic shapes and clear visual hierarchy',
        '二维卡通插画观感、简化图形造型与清楚的视觉层级',
        'North American adult satire, contemporary social settings, precise dialogue acting and controlled comic timing.',
        '北美成人讽刺题材、当代社会环境、精确对白表演与受控喜剧节奏。'
    ),
    'global-round-face-meme-comedy': recipe(
        'Original 2D cartoon illustration with bold consistent black outlines, large gray-white round faces, oversized half-lidded eyes, small simplified bodies and hands, distinctive hairstyles and colored clothing, flat fills with minimal cel shadows, and colorful clearly drawn backgrounds; stable head-to-body ratios and facial landmarks',
        '原创二维卡通插画，粗细一致的黑色轮廓、灰白大圆脸、夸张的半睁眼、小巧简化的身体与手部、独特发型和彩色服装、平涂色块与少量赛璐璐阴影，背景色彩清楚，头身比例与五官位置稳定',
        'Everyday absurd comedy with one setup, anomaly, reaction and visual reversal; one comic beat per shot, eye and brow acting, mouth shapes, brief deadpan pauses and continuous props. The creator chooses the setting, cast and story.',
        '日常荒诞喜剧，以铺垫、异常、反应和视觉反转组织段子；每镜一个笑点，突出眼神、眉毛、嘴形、短暂停顿与道具连续性。具体场景、人物与故事由创作者决定。'
    ),
    'global-eu-auteur': recipe(
        '2D illustration, expressive irregular shapes, deliberate negative space and a carefully limited graphic palette',
        '二维插画观感，富有表现力的不规则造型、精心安排的留白与少量图形色彩',
        'European independent animation as a production reference and subtle character acting; no single country or story is specified.',
        '以欧洲独立动画为制作参考，并建议细微人物表演；没有指定单一国家或故事。'
    ),
    'retro-anime': recipe(
        '2D cel-style illustration, analog color texture and strong graphic shadows',
        '二维赛璐璐观感、模拟胶片色彩质感与强烈图形阴影',
        'Retro anime production reference and economical pose-to-pose animation timing.',
        '复古日漫制作参考与简练的姿势间动画节奏。'
    ),
    'q-version': recipe(
        '2D illustration, coherent super-deformed proportions and simple readable silhouettes',
        '二维插画观感、统一的夸张头身比例与简洁易读的剪影',
        'Chibi character-design convention and expressive comic acting; the complete recipe does not specify a location or story.',
        'Q版角色造型约定与夸张喜剧表演；完整配方未指定地点或故事。'
    ),
    'fantasy-anime': recipe(
        '2D cel-style illustration, clean linework, deliberate color relationships and readable silhouettes',
        '二维赛璐璐观感、干净线条、明确色彩关系与清楚剪影',
        'Fantasy subject matter, coherent magical production design and readable action.',
        '奇幻题材、连贯的魔法美术设定与易读动作。'
    ),
    'noir-anime': recipe(
        '2D cel-style illustration, selective hard shadows and a restrained palette',
        '二维赛璐璐观感、选择性的硬边阴影与克制配色',
        'Noir genre reference and psychologically precise character staging.',
        '黑色电影题材参考与心理关系明确的人物调度。'
    ),
    'lyrical-sky-anime': recipe(
        '2D illustration, atmospheric gradients, layered environmental depth and softly controlled light',
        '二维插画观感、富有空气感的渐变、层叠环境纵深与柔和受控的光线',
        'Sky-led lyrical environments, restrained character acting and deliberate light transitions.',
        '以天空为主的抒情环境、克制人物表演与精心安排的光线变化。'
    ),
    'sports-anime': recipe(
        '2D cel-style illustration, clear anatomy, readable poses and legible spatial relationships',
        '二维赛璐璐观感、清楚的人体结构、易读姿态与明确空间关系',
        'Sports subject matter, athletic poses, stable field geography and complete anticipation, action and recovery.',
        '体育题材、运动姿态、稳定的场地空间，以及完整的预备、行动和收势。'
    ),
    'magical-heroine-anime': recipe(
        '2D cel-style illustration, consistent silhouettes and controlled luminous accents',
        '二维赛璐璐观感、统一剪影与受控发光点缀',
        'Magical heroine genre, costume continuity, symbolic light motifs and readable character performance.',
        '魔法少女题材、服装连续性、象征性光效图案与易读人物表演。'
    ),
    claymation: recipe(
        'Tactile clay-like surface, softly sculpted forms and visible handmade material variation',
        '有触感的黏土表面观感、柔和雕塑造型与可见的手工材质变化',
        'Handmade clay stop-motion production reference, practical miniature sets and deliberate frame-by-frame acting.',
        '手工黏土定格制作参考、实物微缩布景与精心安排的逐帧表演。'
    ),
    anime: recipe(
        '2D cel-style illustration, clean ink lines, flat layered shadows and carefully composed backgrounds',
        '二维赛璐璐观感、干净墨线、平涂分层阴影与精心安排的背景构图',
        'Japanese cel-animation production reference and expressive pose timing.',
        '日本赛璐璐动画制作参考与富有表现力的姿势节奏。'
    ),
    'anime-film': recipe(
        '2D hand-drawn illustration, richly observed environmental detail, varied line rhythm and cinematic color design',
        '二维手绘插画观感、细致观察的环境细节、富于节奏的线条与电影感色彩设计',
        'Japanese animated-feature production reference and quiet acting beats.',
        '日本动画长片制作参考与安静克制的表演节拍。'
    ),
    'shoujo-manga': recipe(
        '2D illustration, delicate line hierarchy, close framing and airy translucent decorative overlays',
        '二维插画观感、细腻线条层级、近景构图与轻盈半透明装饰叠层',
        'Shōjo manga tradition, emotional close-ups, symbolic imagery and elegant screen transitions.',
        '少女漫画传统、情绪特写、象征意象与优雅画面转场。'
    ),
    'shonen-action': recipe(
        '2D graphic illustration, bold silhouettes, sparingly used directional lines and clearly defined poses',
        '二维图形插画观感、大胆剪影、适量方向线与清楚姿态',
        'Shōnen action tradition, impact poses and escalating camera energy.',
        '少年动作漫画传统、打击姿势与逐步升级的镜头动势。'
    ),
    'mecha-anime': recipe(
        '2D cel-style illustration, precise constructed contours and cel-shaded metallic surfaces',
        '二维赛璐璐观感、精确结构轮廓与赛璐璐金属表面明暗',
        'Original mecha designs, engineered joints and cockpits, human-scale staging and controlled mechanical motion.',
        '原创机甲设计、机械关节与驾驶舱、人体尺度调度与受控机械运动。'
    ),
    webtoon: recipe(
        '2D digital illustration, clean linework, gradient lighting, expressive close framing and clear small-scale readability',
        '二维数字插画观感、干净线条、渐变光影、表情近景与缩小后仍清楚的画面',
        'Korean webtoon reference and vertical-scroll composition; this does not itself create a chapter sequence or change the export layout.',
        '韩国条漫参考与纵向阅读构图；配方本身不会建立章序或修改导出版式。'
    ),
    'global-kr-drama': recipe(
        '2D digital illustration, polished clean shapes and soft controlled gradients',
        '二维数字插画观感、整洁精致的造型与柔和受控的渐变',
        'Contemporary Korean illustration reference, fashion-aware clothing and intimate drama blocking.',
        '当代韩国插画参考、时尚服装与亲密情感戏调度。'
    ),
    'cn-3d': recipe(
        'Stylized 3D appearance, sculpted forms and cinematic volumetric lighting',
        '风格化三维观感、雕塑式造型与电影感体积光',
        'Chinese animation production reference, original character design and researched costume and environment details.',
        '中国动画制作参考、原创角色造型与经研究的服装及环境细节。'
    ),
    'chinese-ink': recipe(
        'Ink-wash and fine-brush illustration, controlled brush rhythm, mineral-color accents, paper texture and atmospheric negative space',
        '水墨与工笔插画观感、受控笔触节奏、矿物色点缀、纸张质感与有空气感的留白',
        'Chinese ink-and-gongbi production reference and graceful motion.',
        '中国水墨与工笔制作参考，以及舒展的运动方式。'
    ),
    'paper-cutout': recipe(
        'Layered cut-paper appearance, crisp silhouettes, visible paper fibers and theatrical light',
        '分层剪纸观感、清晰剪影、可见纸纤维与舞台光线',
        'Chinese paper-cut and shadow-theatre production references, articulated planar motion.',
        '中国剪纸与皮影戏制作参考，以及平面关节运动。'
    ),
    'graphic-novel': recipe(
        '2D comic illustration, confident ink contours, graphic color blocks and readable silhouettes',
        '二维漫画插画观感、果断墨线轮廓、图形色块与易读剪影',
        'North American comic-book reference, cinematic panel-like staging and action.',
        '北美漫画书参考、电影感分格调度与动作。'
    ),
    'global-na-tv-cartoon': recipe(
        '2D cartoon illustration, simple shapes, elastic readable poses and crisp silhouettes',
        '二维卡通插画观感、简洁造型、有弹性且易读的姿态与清晰剪影',
        'North American television-cartoon production reference and rhythmic limited animation.',
        '北美电视卡通制作参考与富有节奏的有限动画。'
    ),
    'western-3d': recipe(
        'Stylized 3D appearance, tactile surfaces, expressive eyes and warm cinematic light',
        '风格化三维观感、有触感的表面、富有表现力的眼睛与温暖电影光线',
        'Family-animation production reference, believable age-appropriate proportions and readable staging.',
        '家庭动画制作参考、可信且符合年龄的比例与易读调度。'
    ),
    'global-eu-clear-line': recipe(
        '2D clear-line illustration, evenly weighted clean contours, flat color fields and balanced composition',
        '二维清晰线条插画观感、粗细均匀的干净轮廓、平涂色面与均衡构图',
        'Franco-Belgian clear-line reference, precise architecture, readable props and page-like staging.',
        '法比清晰线条漫画参考、精确建筑、易读道具与整页式调度。'
    ),
    'global-eu-painted': recipe(
        'Hand-painted appearance, visible brushwork, layered pigment and expressive atmospheric light',
        '手绘颜料观感、可见笔触、叠层色料与富有表现力的氛围光',
        'European painterly-animation production reference and atmospheric transitions.',
        '欧洲绘画动画制作参考与氛围转场。'
    ),
    'global-eu-stopmotion': recipe(
        'Handmade puppet-like appearance, tactile materials and miniature-scale surface detail',
        '手工偶形观感、有触感的材质与微缩尺度表面细节',
        'Central European puppet and stop-motion production reference, miniature sets, deliberate frame-by-frame acting and uncanny folk atmosphere.',
        '中欧偶动画与定格制作参考、微缩布景、精心安排的逐帧表演与略带诡异的民俗氛围。'
    ),
    'global-eu-print': recipe(
        'Print-like illustration, carved line texture, a limited ink palette, slight registration offsets and bold graphic silhouettes',
        '版画插画观感、刻线纹理、少量油墨色、轻微套印偏差与大胆图形剪影',
        'European printmaking animation as a production reference; the recipe adds no specific location or story.',
        '以欧洲版画动画为制作参考；配方没有额外指定地点或故事。'
    ),
    'global-sa-indian-2d': recipe(
        '2D illustration, saturated but controlled colors and clear storytelling silhouettes',
        '二维插画观感、饱和但受控的色彩与清楚叙事剪影',
        'Indian regional animation reference, researched local costume and architecture, and rhythmic gesture.',
        '印度地区动画参考、经研究的当地服装和建筑，以及富有节奏的手势。'
    ),
    'global-sa-folk': recipe(
        '2D illustration, deliberate geometric patterning, flat layered color and rhythmic ornament',
        '二维插画观感、精心安排的几何图案、平涂叠层色彩与富有节奏的装饰',
        'South Asian folk-art reference and region-specific material details; distinct source traditions need to be named by the creator.',
        '南亚民间艺术参考与具体地区的材质细节；不同来源传统需由作者明确。'
    ),
    'global-sa-3d': recipe(
        'Stylized 3D appearance, expressive sculpted forms and softly readable surface detail',
        '风格化三维观感、富有表现力的雕塑造型与柔和易读的表面细节',
        'South Asian settings and textiles, warm family staging and physically coherent motion.',
        '南亚场景与织物、温暖家庭调度与符合物理关系的运动。'
    ),
    'global-sea-indonesia': recipe(
        '2D digital illustration, crisp graphic linework, readable shapes and clear foreground-background separation',
        '二维数字插画观感、清晰图形线条、易读造型与明确前后景分离',
        'Indonesian urban folklore, tropical street details, researched local textiles and supernatural motifs.',
        '印尼都市民俗、热带街道细节、经研究的当地织物与超自然意象。'
    ),
    'global-sea-thai': recipe(
        '2D illustration, humid-looking night color, controlled low light and clear facial detail',
        '二维插画观感、湿润夜色、受控低照明与清楚面部细节',
        'Thai supernatural drama, expressive acting, researched urban and ritual details and eerie atmosphere.',
        '泰国超自然戏剧、富有表现力的表演、经研究的都市和仪式细节与诡异氛围。'
    ),
    'global-sea-philippines': recipe(
        '2D graphic illustration, strong ink silhouettes and luminous warm-cool contrast',
        '二维图形插画观感、强烈墨线剪影与明亮冷暖对比',
        'Filipino graphic drama, tropical city light, lived-in community spaces and emotionally direct staging.',
        '菲律宾图形戏剧、热带城市光线、有生活感的社区空间与直接的情绪调度。'
    ),
    'global-sea-malaysia': recipe(
        '2D graphic illustration, crisp forms and clearly separated visual layers',
        '二维图形插画观感、清晰造型与分明画面层次',
        'Malaysian multicultural settings, tropical architecture, multiple languages and everyday community details.',
        '马来西亚多文化场景、热带建筑、多种语言与日常社区细节。'
    ),
    'global-la-mexico': recipe(
        '2D illustration, vivid graphic color and expressive silhouettes',
        '二维插画观感、鲜明图形色彩与富有表现力的剪影',
        'Mexican folklore fantasy, researched regional motifs and warm family storytelling.',
        '墨西哥民俗奇幻、经研究的地区图案与温暖家庭叙事。'
    ),
    'global-la-brazil': recipe(
        '2D illustration, rhythmic graphic shapes, visible surface texture and saturated daylight colors',
        '二维插画观感、富有节奏的图形造型、可见表面纹理与饱和日光色彩',
        'Brazilian urban music, city-specific textures and expressive movement.',
        '巴西都市音乐、具体城市的纹理与富有表现力的运动。'
    ),
    'global-la-serial': recipe(
        '2D illustration, expressive close framing and bold contrasting color',
        '二维插画观感、富有表现力的近景构图与大胆对比色彩',
        'Latin American serial drama, emotional color direction, relationship blocking and city-specific production design.',
        '拉丁美洲连续剧情、情绪色彩方向、关系调度与具体城市的美术设定。'
    ),
    'global-africa-west': recipe(
        '2D illustration, confident graphic shapes and clearly readable silhouettes',
        '二维插画观感、果断图形造型与清楚易读的剪影',
        'Contemporary West African references, researched textiles and architecture, lively gesture and community-centered staging.',
        '当代西非参考、经研究的织物和建筑、生动手势与以社区为中心的调度。'
    ),
    'global-africa-east': recipe(
        '2D digital illustration, clear linework and natural colors',
        '二维数字插画观感、清晰线条与自然色彩',
        'Contemporary East African references, specific cities and landscapes, and grounded human performance.',
        '当代东非参考、具体城市与风景，以及贴近生活的人物表演。'
    ),
    'global-africa-future': recipe(
        'Stylized dimensional illustration, bold constructed silhouettes and luminous but controlled surface lighting',
        '风格化立体插画观感、大胆结构剪影与明亮但受控的表面光线',
        'Afrofuturist subject matter, future-facing African design references and researched cultural details.',
        '非洲未来主义题材、面向未来的非洲设计参考与经研究的文化细节。'
    ),
    'global-mena-arabic': recipe(
        '2D illustration, decorative geometry, clear layered shapes and a warm night palette',
        '二维插画观感、装饰几何、清楚叠层造型与温暖夜色配色',
        'Arabic-speaking regional illustration references, specific architecture and researched local details.',
        '阿拉伯语地区插画参考、具体建筑与经研究的当地细节。'
    ),
    'global-mena-persian': recipe(
        'Miniature-painting appearance, intricate flat perspective, jewel-like color and ornamental linework',
        '细密画观感、精细平面透视、宝石般色彩与装饰线条',
        'Persian miniature historical reference, deliberate historical research and adaptation into motion design.',
        '波斯细密画历史参考、明确的历史研究与动态设计改编。'
    ),
    'global-mena-desert': recipe(
        '2D illustration, restrained ornament and cinematic dusk lighting',
        '二维插画观感、克制装饰与电影感暮色光线',
        'Contemporary MENA fantasy, modern cities, desert ecology and specific local architecture.',
        '当代中东北非奇幻、现代城市、沙漠生态与具体当地建筑。'
    ),
    'global-hybrid-ink-cel': recipe(
        '2D illustration combining controlled ink texture with cel shading, clear line hierarchy and a limited palette',
        '受控墨色质感与赛璐璐阴影结合的二维插画观感、清楚线条层级与少量配色',
        'A declared global ink-and-cel production blend and cinematic staging; no specific location or story is added.',
        '明确采用跨文化水墨与赛璐璐制作混合参考，并建议电影感调度；没有指定地点或故事。'
    ),
    'global-hybrid-paper-3d': recipe(
        'Dimensional cut-paper appearance, visible cut edges and fibers, layered shadows and tactile handmade surfaces',
        '立体剪纸观感、可见切边与纸纤维、叠层阴影与有触感的手工表面',
        'Paper-and-3D production reference and dimensional camera movement.',
        '纸艺与三维混合制作参考，以及立体空间中的镜头运动。'
    )
}

export function getAnimeStyleRecipe(key: string | undefined): AnimeStyleRecipe | undefined {
    return key ? recipes[key] : undefined
}
