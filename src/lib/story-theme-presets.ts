import type { ProjectGenreLabel } from './project-genres'

export const STORY_THEME_GROUPS = [
    { key: 'comedy-satire', label: '喜剧与讽刺' },
    { key: 'careers-society', label: '职业与社会' },
    { key: 'family-growth', label: '家庭、友情与成长' },
    { key: 'identity-fate', label: '身份与命运' },
    { key: 'history-adventure', label: '历史与冒险' },
    { key: 'speculative-ethics', label: '科幻与未来伦理' },
    { key: 'relationship', label: '成人情感与欲望' },
    { key: 'sexuality-intimacy', label: '性与亲密关系' },
    { key: 'romance-tension', label: '爱情与暧昧' },
    { key: 'relationship-ethics', label: '不伦、三角恋与关系伦理' },
    { key: 'queer-love', label: '同性与多元爱情' },
    { key: 'dark-conflict', label: '暗黑与暴力美学' },
    { key: 'fear-mystery', label: '惊悚恐怖与悬疑' }
] as const

export interface StoryThemePreset {
    key: string
    label: string
    hint: string
    group: (typeof STORY_THEME_GROUPS)[number]['key']
    genre: ProjectGenreLabel
    /** Canonical appeal tag: persisted independently of the selected rendering style. */
    tag: string
    direction: string
}

export const STORY_THEME_PRESETS: StoryThemePreset[] = [
    {
        key: 'misunderstanding-comedy',
        label: '误会喜剧',
        hint: '信息错位、连锁误会、笑点回收',
        group: 'comedy-satire',
        genre: '喜剧',
        tag: '误会喜剧',
        direction: { prompt: '分别建立各方掌握的信息与错误判断，让为解决问题采取的行动引发下一层误会；澄清需要新证据或真实代价，笑点回收保留事件后果。' }.prompt
    },
    {
        key: 'absurdist-satire',
        label: '荒诞讽刺',
        hint: '制度悖论、夸张规则、现实映照',
        group: 'comedy-satire',
        genre: '喜剧',
        tag: '荒诞讽刺',
        direction: { prompt: '先建立一套可重复检验的荒诞规则，再让人物以各自利益认真应对；夸张揭示具体制度矛盾，每次升级来自规则与选择，不用随机事件代替讽刺对象。' }.prompt
    },
    {
        key: 'black-comedy',
        label: '黑色幽默',
        hint: '困境反差、道德窘境、冷面笑点',
        group: 'comedy-satire',
        genre: '喜剧',
        tag: '黑色幽默',
        direction: { prompt: '从人物在严肃困境中的自利策略、尴尬与预期落差产生幽默，保持冷静叙述和因果兑现；笑点暴露矛盾，不抹去受影响者的代价。' }.prompt
    },
    {
        key: 'workplace-ensemble-comedy',
        label: '职场群像喜剧',
        hint: '团队摩擦、工作目标、人情与规则',
        group: 'comedy-satire',
        genre: '喜剧',
        tag: '职场群像喜剧',
        direction: { prompt: '围绕共同工作目标设置不同岗位的欲望、能力和利益冲突，以协作失误及补救组织笑点；角色各有专长，项目结果随团队选择改变。' }.prompt
    },
    {
        key: 'entrepreneurship',
        label: '创业沉浮',
        hint: '产品、现金流、伙伴与选择',
        group: 'careers-society',
        genre: '职场 / 商战',
        tag: '创业沉浮',
        direction: { prompt: '明确产品、客户、现金流与团队分工，让筹资、试错和交付改变资源与关系；成功依赖具体决策及成本，失败留下债务、责任或策略变化。' }.prompt
    },
    {
        key: 'corporate-power-struggle',
        label: '商业博弈',
        hint: '交易、竞争、资源控制与代价',
        group: 'careers-society',
        genre: '职场 / 商战',
        tag: '商业博弈',
        direction: { prompt: '建立竞争各方的资产、信息和交易目标，以谈判、合同和可验证经营行动推进；区分账面价值、现金与控制权，胜负产生真实资源转移。' }.prompt
    },
    {
        key: 'medical-rescue',
        label: '医疗救援',
        hint: '诊疗判断、团队协作、生命抉择',
        group: 'careers-society',
        genre: '医疗',
        tag: '医疗救援',
        direction: { prompt: '以患者处境、有限诊疗信息、时间压力和团队分工组织行动，诊疗变化要有依据；让选择影响患者与医护关系，保留知情沟通和不确定性。' }.prompt
    },
    {
        key: 'courtroom-defense',
        label: '法庭辩护',
        hint: '证据攻防、程序、正义与代价',
        group: 'careers-society',
        genre: '律政',
        tag: '法庭辩护',
        direction: { prompt: '围绕具体法律争点建立证据来源、证明范围和程序阶段，庭审反转来自可回查材料；区分事实真相、诉讼策略与法院认定，判决产生实际后果。' }.prompt
    },
    {
        key: 'investigative-journalism',
        label: '调查新闻',
        hint: '线索核实、消息源、公开与责任',
        group: 'careers-society',
        genre: '社会现实',
        tag: '调查新闻',
        direction: { prompt: '从具体公共事件出发，记录线索、交叉核实、采访回应和编辑判断，区分指控与证实；报道选择改变消息源处境和记者责任，不以单一传闻定论。' }.prompt
    },
    {
        key: 'rural-community',
        label: '乡村变迁',
        hint: '返乡、土地、生计与社区协商',
        group: 'careers-society',
        genre: '乡村',
        tag: '乡村变迁',
        direction: { prompt: '建立当地季节、生计、土地与家庭关系，让产业变化或返乡计划触发多方利益协商；村民有不同愿望，改变依靠资源与劳动，不靠口号或单一救世主。' }.prompt
    },
    {
        key: 'education-mentorship',
        label: '教育与师生',
        hint: '学习困境、信任、成长与边界',
        group: 'careers-society',
        genre: '剧情',
        tag: '教育与师生',
        direction: { prompt: '从具体学习障碍、家庭处境和教育资源建立冲突，师生通过尝试、反馈和共同决定积累信任；成长以行为变化呈现，教师保持职业边界。' }.prompt
    },
    {
        key: 'public-policy-conflict',
        label: '公共议题博弈',
        hint: '政策、利益协商、问责与公众',
        group: 'careers-society',
        genre: '政治',
        tag: '公共议题博弈',
        direction: { prompt: '明确虚构制度、政策目标和受影响群体，通过听证、谈判与执行后果展现价值冲突；各方有可理解利益，方案有预算与问责，避免空泛演说解决问题。' }.prompt
    },
    {
        key: 'intergenerational-family',
        label: '亲子与代际',
        hint: '照料责任、价值差异、关系边界',
        group: 'family-growth',
        genre: '家庭',
        tag: '亲子与代际',
        direction: { prompt: '用具体照料、经济安排和家庭决定呈现代际差异，儿童与老人都有自己的需求和能动性；关系改善来自沟通后的行动，而非牺牲一方自动和解。' }.prompt
    },
    {
        key: 'female-self-discovery',
        label: '女性成长',
        hint: '自我选择、职业、关系与独立',
        group: 'family-growth',
        genre: '剧情',
        tag: '女性成长',
        direction: { prompt: '给予女性角色具体职业、关系与自我目标，以主动决定、试错和承担代价推动成长；支持关系帮助她行动，成就不只由爱情或他人认可定义。' }.prompt
    },
    {
        key: 'friendship-bonds',
        label: '友情羁绊',
        hint: '共同经历、分歧、支持与重建',
        group: 'family-growth',
        genre: '青春成长',
        tag: '友情羁绊',
        direction: { prompt: '建立朋友各自目标与共同经历，以利益分歧、互助选择和承担责任检验信任；友情变化来自实际行动，不靠永远一致或一句口号证明。' }.prompt
    },
    {
        key: 'sports-comeback',
        label: '竞技逆袭',
        hint: '训练、战术、团队与赛场兑现',
        group: 'family-growth',
        genre: '体育 / 竞技',
        tag: '竞技逆袭',
        direction: { prompt: '明确比赛规则、能力短板、训练过程与对手策略，胜负来自准备和临场选择；伤病、体力、赛程及团队磨合持续影响表现，不凭突然觉醒获胜。' }.prompt
    },
    {
        key: 'musical-dream',
        label: '音乐追梦',
        hint: '创作、排练、舞台与自我表达',
        group: 'family-growth',
        genre: '音乐 / 歌舞',
        tag: '音乐追梦',
        direction: { prompt: '让创作与排练解决具体表达或协作难题，演出改变人物选择和关系；舞台成果呼应此前练习与代价，歌曲在故事中承担情感或情节功能。' }.prompt
    },
    {
        key: 'late-life-renewal',
        label: '银发新生',
        hint: '退休、晚年友谊、新目标与尊严',
        group: 'family-growth',
        genre: '生活 / 治愈',
        tag: '银发新生',
        direction: { prompt: '以老年角色自己的愿望、身体条件、经验和资源组织新目标，让学习、友谊与家庭协商推动生活变化；保留自主与尊严，不把老人只写成被照料者。' }.prompt
    },
    {
        key: 'healing-after-loss',
        label: '失落与疗愈',
        hint: '告别、日常重建、支持与接纳',
        group: 'family-growth',
        genre: '生活 / 治愈',
        tag: '失落与疗愈',
        direction: { prompt: '保留失落的具体对象与生活影响，通过日常行动、支持关系和反复尝试表现恢复；情绪可以反复，新的生活目标不抹去原有记忆。' }.prompt
    },
    {
        key: 'hidden-identity',
        label: '隐藏身份',
        hint: '身份伪装、知情边界、证据揭示',
        group: 'identity-fate',
        genre: '剧情',
        tag: '隐藏身份',
        direction: { prompt: '分别设定真实身份、公开身份及观众和角色的知情范围，让隐瞒服务具体目标；揭露依靠可回查证据，并改变关系、资源或行动风险。' }.prompt
    },
    {
        key: 'body-swap',
        label: '身份互换',
        hint: '角色错位、生活体验、规则与代价',
        group: 'identity-fate',
        genre: '奇幻',
        tag: '身份互换',
        direction: { prompt: '预先明确互换对象、触发、记忆与恢复条件，外表、身体能力和社会身份分别记录；让应对他人生活的决定改变认知与关系，不能临时修改规则脱困。' }.prompt
    },
    {
        key: 'class-mobility',
        label: '阶层跨越',
        hint: '机会、资源差异、归属与选择',
        group: 'identity-fate',
        genre: '社会现实',
        tag: '阶层跨越',
        direction: { prompt: '具体呈现教育、财产、人脉和劳动机会的差异，让角色为资源与归属作出选择；跨越存在成本与持续适应，不用身世揭晓自动解决所有冲突。' }.prompt
    },
    {
        key: 'second-life-rebirth',
        label: '重生改命',
        hint: '前世线索、选择分岔、命运代价',
        group: 'identity-fate',
        genre: '穿越 / 重生',
        tag: '重生改命',
        direction: { prompt: '固定回返时点、记忆边界与已知前世事实，新选择改变未来后，旧经验不再保证结果；以策略、关系和代价体现改命，避免万能预知。' }.prompt
    },
    {
        key: 'contract-partnership',
        label: '契约关系',
        hint: '共同目的、约定边界、信任变化',
        group: 'identity-fate',
        genre: '爱情',
        tag: '契约关系',
        direction: { prompt: '交代成年双方订立关系约定的独立目的、知情同意、履约义务和退出代价，信任随履约与自由选择变化；约定不取消各方拒绝亲密的权利。' }.prompt
    },
    {
        key: 'undercover-espionage',
        label: '谍战潜伏',
        hint: '掩护身份、情报核验、暴露风险',
        group: 'history-adventure',
        genre: '谍战',
        tag: '谍战潜伏',
        direction: { prompt: '明确任务、掩护身份、情报价值和各方知情边界，通过接近、核验、传递和撤离升级风险；失误改变行动条件，身份识破要有证据。' }.prompt
    },
    {
        key: 'heist-operation',
        label: '盗窃行动',
        hint: '团队分工、计划偏差、信任与追责',
        group: 'history-adventure',
        genre: '犯罪',
        tag: '盗窃行动',
        direction: { prompt: '以虚构目标、团队分工、信任与计划偏差组织犯罪故事，铺垫让观众理解转折；行动后果持续影响人物和受害者，不把团队成功等同于免除责任。' }.prompt
    },
    {
        key: 'myth-reimagining',
        label: '神话新编',
        hint: '原典传统、原创视角、神力规则',
        group: 'history-adventure',
        genre: '神话',
        tag: '神话新编',
        direction: { prompt: '明确所用神话传统、已给原典与原创改编边界，为神力和仪式设置一致代价；新视角通过角色选择重释冲突，不将不同传统随机拼接为史实。' }.prompt
    },
    {
        key: 'historical-investigation',
        label: '古装探案',
        hint: '时代制度、物证线索、推理破局',
        group: 'history-adventure',
        genre: '悬疑 / 推理',
        tag: '古装探案',
        direction: { prompt: '依据已定时代的交通、技术、身份制度与司法方式布置案件，通过可观察证据推理；人物只能使用当时可得信息与手段，反转回应此前线索。' }.prompt
    },
    {
        key: 'cultural-heritage',
        label: '非遗传承',
        hint: '技艺、师徒、现代生计与传承',
        group: 'history-adventure',
        genre: '剧情',
        tag: '非遗传承',
        direction: { prompt: '围绕一种具体技艺的学习、制作和生计难题建立师徒或代际冲突，尊重来源与地方差异；传承通过实践、协商和适应完成，不靠神秘血统替代训练。' }.prompt
    },
    {
        key: 'disaster-solidarity',
        label: '灾难互助',
        hint: '预警、搜救、有限资源与抉择',
        group: 'history-adventure',
        genre: '灾难',
        tag: '灾难互助',
        direction: { prompt: '建立灾害阶段、可用信息、路线和救援资源，让分工、等待与资源分配形成抉择；人物伤情与位置连续，互助带来具体结果和代价。' }.prompt
    },
    {
        key: 'time-loop',
        label: '时空循环',
        hint: '重置规则、信息积累、破局代价',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '时空循环',
        direction: { prompt: '固定循环起点、重置条件、保留信息和可改变变量，每轮尝试检验新假设并改变策略；破局来自已建立规则和人物选择，不以临时新增例外收尾。' }.prompt
    },
    {
        key: 'ai-ethics',
        label: '人工智能伦理',
        hint: '自主性、算法权力、责任与共处',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '人工智能伦理',
        direction: { prompt: '明确虚构智能系统的能力、训练或授权限制与利益相关者，以具体错误、决策和责任归属推进；角色对意识的判断与世界已证实事实分开。' }.prompt
    },
    {
        key: 'first-contact',
        label: '外星接触',
        hint: '语言障碍、未知文明、误判与协作',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '外星接触',
        direction: { prompt: '以可观察信号和有限沟通能力建立未知文明，观察、假设与验证逐步改变接触策略；双方意图不能凭外形直接断定，误判有可追溯原因和后果。' }.prompt
    },
    {
        key: 'climate-futures',
        label: '环境危机',
        hint: '生态变化、资源选择、共同未来',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '环境危机',
        direction: { prompt: '明确虚构环境变化的时间尺度、资源压力和群体处境，以适应、协商和行动选择推进；区分设定推演与真实科学结论，解决方案有成本与局限。' }.prompt
    },
    {
        key: 'memory-and-identity',
        label: '记忆与自我',
        hint: '记忆编辑、人格连续、真实与选择',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '记忆与自我',
        direction: { prompt: '固定记忆读取、删除或移植的技术边界，分别记录客观事件、存储记录和人物记忆；身份危机通过具体关系和决定推进，反转不任意抹去已发生事实。' }.prompt
    },
    {
        key: 'space-colony',
        label: '太空殖民',
        hint: '封闭生态、航行限制、自治与生存',
        group: 'speculative-ethics',
        genre: '科幻',
        tag: '太空殖民',
        direction: { prompt: '明确航程、通讯延迟、能源与生命维持约束，以资源分配、自治和协作推动冲突；技术问题与社会选择互相影响，不用无限补给或瞬时救援取消代价。' }.prompt
    },
    {
        key: 'adult-relationships',
        label: '成人情感',
        hint: '成熟关系、现实压力、亲密与独立',
        group: 'relationship',
        genre: '爱情',
        tag: '成人情感',
        direction: { prompt: '围绕成年人的亲密、信任、独立和现实责任推进关系，每个人都有关系以外的目标；情感转变由具体行为与选择触发。' }.prompt
    },
    {
        key: 'charged-attraction',
        label: '暧昧张力',
        hint: '双向试探、潜台词、靠近与退让',
        group: 'romance-tension',
        genre: '爱情',
        tag: '暧昧张力',
        direction: { prompt: '以成年角色的双向注意、潜台词、眼神目标、迟疑与主动选择积累暧昧张力，身体距离变化须有情绪依据与回应，亲密描写服务关系推进。' }.prompt
    },
    {
        key: 'desire-ethics',
        label: '欲望与伦理',
        hint: '诱惑、关系边界、选择的代价',
        group: 'relationship-ethics',
        genre: '剧情',
        tag: '欲望与伦理',
        direction: { prompt: '让成年人的欲望与责任、忠诚、自我认同发生具体冲突；各方有自主选择与拒绝的权利，背叛、隐瞒或越界应留下可见后果，不以说教代替人物抉择。' }.prompt
    },
    {
        key: 'forbidden-attraction',
        label: '禁忌吸引',
        hint: '立场冲突、社会阻力、越界的诱惑',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '禁忌吸引',
        direction: { prompt: '以成年角色之间的阵营、职业利益、承诺或社会立场冲突建立禁忌吸引，交代双方知情状态与真实代价；关系发展保留同意、拒绝和退出的能动性。' }.prompt
    },
    {
        key: 'marital-betrayal',
        label: '婚姻背叛',
        hint: '信任崩塌、秘密揭露、重建或离开',
        group: 'relationship-ethics',
        genre: '家庭',
        tag: '婚姻背叛',
        direction: { prompt: '为背叛设置可回查的事实和关系历史，区分指控、误信与证实；选择和解、分离或追责需要实际行动及经济与家庭后果。' }.prompt
    },
    {
        key: 'dangerous-love',
        label: '危险爱情',
        hint: '吸引与不信任、秘密、双重立场',
        group: 'romance-tension',
        genre: '爱情',
        tag: '危险爱情',
        direction: { prompt: '让吸引与危险来自已建立的秘密、职业、阵营或利益冲突；以主动选择和可信风险升级关系，不把跟踪、胁迫或剥夺自主权自动写成深情。' }.prompt
    },
    {
        key: 'power-and-intimacy',
        label: '权力与亲密',
        hint: '资源不对等、关系谈判、重夺主动权',
        group: 'relationship-ethics',
        genre: '剧情',
        tag: '权力与亲密',
        direction: { prompt: '具体交代资源、地位和依赖关系如何影响成年人的亲密选择，弱势一方保留独立目标、拒绝与退出路径；权力变化通过行为与资源变化表现。' }.prompt
    },
    {
        key: 'adult-love-triangle',
        label: '成人情感三角',
        hint: '多方欲望、坦白与隐瞒、关系抉择',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '成人情感三角',
        direction: { prompt: '区分每位成年角色的欲望、知情状态、承诺与底线，情感三角通过行动和后果推进；避免把第三方写成仅制造误会的工具或无限拖延可直接澄清的问题。' }.prompt
    },
    {
        key: 'obsession-boundaries',
        label: '执念与边界',
        hint: '占有欲、失控、重建自我',
        group: 'relationship-ethics',
        genre: '惊悚',
        tag: '执念与边界',
        direction: { prompt: '以人物行为呈现执念如何侵蚀判断和边界，受影响者有视角和主动应对；控制、跟踪与伤害产生真实后果，不因一句爱你就消除责任。' }.prompt
    },
    {
        key: 'mature-second-chance',
        label: '成熟破镜重圆',
        hint: '旧伤责任、实际改变、重新选择',
        group: 'romance-tension',
        genre: '爱情',
        tag: '成熟破镜重圆',
        direction: { prompt: '保留成年关系破裂的具体原因，以承担责任、长期可见改变和新的共同选择重建信任，允许重逢后选择分离，不用一次道歉自动修复旧伤。' }.prompt
    },
    {
        key: 'queer-adult-love',
        label: '多元成人爱情',
        hint: '不同性别关系、身份认同、平等亲密',
        group: 'queer-love',
        genre: '爱情',
        tag: '多元成人爱情',
        direction: { prompt: '忠实保留明确设定的成年角色性别、身份与关系，给予各方独立目标和平等情感主体性；社会压力可以参与冲突，但不能取代具体人物的欲望与选择。' }.prompt
    },
    {
        key: 'intimate-suspense',
        label: '亲密关系悬疑',
        hint: '枕边秘密、证据、信任反转',
        group: 'relationship',
        genre: '悬疑 / 推理',
        tag: '亲密关系悬疑',
        direction: { prompt: '将亲密关系中的秘密组织为可回查证据链，区分爱意、怀疑与已证实事实；每次揭示同时改变关系和行动选择，不靠反复误会或随机第三者推进。' }.prompt
    },
    {
        key: 'sexuality-and-intimacy',
        label: '性与亲密',
        hint: '成年人的性观念、情感依赖与亲密沟通',
        group: 'sexuality-intimacy',
        genre: '剧情',
        tag: '性与亲密',
        direction: '围绕成年人的性观念、亲密需求和情感依赖组织人物冲突，以对话、主动选择及关系变化表达；每位角色的欲望、边界和回应都有具体依据。'
    },
    {
        key: 'sexual-attraction-emotion',
        label: '性吸引与情感',
        hint: '身体吸引、情感错位、亲密关系的变化',
        group: 'sexuality-intimacy',
        genre: '爱情',
        tag: '性吸引与情感',
        direction: '区分成年角色的身体吸引、情感依恋与关系承诺，吸引可以先于信任；通过双向注意、言语和相处选择展现欲望与情感的错位及变化。'
    },
    {
        key: 'intimacy-and-commitment',
        label: '性爱与承诺',
        hint: '亲密后的期待、承诺差异、责任与选择',
        group: 'sexuality-intimacy',
        genre: '爱情',
        tag: '性爱与承诺',
        direction: '以成年角色在亲密前后的期待差异、关系定义和承诺谈判推进故事，亲密事件可通过留白与事后反应表达；承诺是否成立取决于清楚沟通和后续行动。'
    },
    {
        key: 'mismatched-intimacy-needs',
        label: '亲密需求差异',
        hint: '欲望差异、情感劳动、重新协商关系',
        group: 'sexuality-intimacy',
        genre: '剧情',
        tag: '亲密需求差异',
        direction: '让成年伴侣的亲密需求、生活压力和表达方式形成具体差异，各方能够坦白需求与拒绝；通过相处安排、沟通失误及改变检验关系，而非将任一方病理化。'
    },
    {
        key: 'sexless-marriage',
        label: '无性婚姻',
        hint: '长期疏离、关系惯性、重新靠近或分开',
        group: 'sexuality-intimacy',
        genre: '家庭',
        tag: '无性婚姻',
        direction: '建立成年婚姻中亲密疏离的时间线、各自感受和生活成因，以具体沟通、求助、重新协商或分离推进；保留双方自主性，不把性当作伴侣必须履行的义务。'
    },
    {
        key: 'bodily-autonomy',
        label: '身体自主',
        hint: '身体认同、欲望表达、自主选择与边界',
        group: 'sexuality-intimacy',
        genre: '剧情',
        tag: '身体自主',
        direction: '围绕成年角色对自身身体、亲密表达与生活安排的自主决定建立冲突，将社会期待与角色真实意愿分开；人物通过具体行动维护边界并承担选择的后果。'
    },
    {
        key: 'sexuality-and-identity',
        label: '性与身份认同',
        hint: '自我探索、欲望认知、身份与关系选择',
        group: 'sexuality-intimacy',
        genre: '剧情',
        tag: '性与身份认同',
        direction: '跟随成年角色理解自身欲望、性取向与亲密关系期待的过程，身份表达由人物自主决定；探索可以有迟疑和变化，以具体经历与选择呈现，避免将认同写成疾病或惩罚。'
    },
    {
        key: 'mutual-secret-crush',
        label: '双向暗恋',
        hint: '错过的信号、克制关心、坦白的时机',
        group: 'romance-tension',
        genre: '爱情',
        tag: '双向暗恋',
        direction: '分别建立两位成年人的暗恋动机、顾虑与可观察信号，让关心、试探与错过逐步改变彼此判断；坦白需要克服已建立的现实阻力，不靠无限误会拖延。'
    },
    {
        key: 'push-pull-romance',
        label: '极限拉扯',
        hint: '靠近与退让、底线试探、情绪反转',
        group: 'romance-tension',
        genre: '爱情',
        tag: '极限拉扯',
        direction: '让成年角色的吸引与退让分别来自具体欲望、底线和现实目标，每次关系反转带来新信息或选择；保持双向回应与退出空间，张力来自人物冲突而非反复无因冷暴力。'
    },
    {
        key: 'long-separated-reunion',
        label: '久别重逢',
        hint: '时间变化、旧日牵挂、重新认识彼此',
        group: 'romance-tension',
        genre: '爱情',
        tag: '久别重逢',
        direction: '明确成年角色分离的缘由、时间及如今各自处境，旧日记忆与现实行为形成对照；重逢后的吸引建立在重新认识与主动选择上，既有承诺和生活不能被自动抹去。'
    },
    {
        key: 'enemies-to-lovers',
        label: '宿敌恋人',
        hint: '立场对抗、相互理解、信任建立',
        group: 'romance-tension',
        genre: '爱情',
        tag: '宿敌恋人',
        direction: '为成年双方设置真实对立目标与可理解立场，让相互理解源于共同经历和可验证行动；从敌意到信任需要承担代价与调整行为，不因身体吸引自动消除先前伤害。'
    },
    {
        key: 'age-gap-adult-romance',
        label: '年龄差爱情',
        hint: '成年人的人生阶段差异与关系选择',
        group: 'romance-tension',
        genre: '爱情',
        tag: '年龄差爱情',
        direction: '双方均为成年人，明确年龄、人生阶段、资源与未来期待的差异；通过实际相处和关系协商呈现吸引与障碍，保留平等表达、经济自主和拒绝的空间。'
    },
    {
        key: 'younger-adult-partner-romance',
        label: '年下爱情',
        hint: '年轻成年伴侣、主动追求、打破年龄预期',
        group: 'romance-tension',
        genre: '爱情',
        tag: '年下爱情',
        direction: '年轻一方必须明确成年，双方均具备独立目标和决定关系的能力；年龄预期带来的张力通过生活阶段、沟通与实际行动展开，不以幼态化表演塑造吸引。'
    },
    {
        key: 'later-life-romance',
        label: '熟龄爱情',
        hint: '人生阅历、照护责任、重新选择亲密',
        group: 'romance-tension',
        genre: '爱情',
        tag: '熟龄爱情',
        direction: '保留熟龄成年角色的既有生活、人生阅历、家庭与照护责任，以共同经历、相处习惯和主动选择建立亲密；人物仍有欲望、成长与未来目标，不被简化为年龄笑话。'
    },
    {
        key: 'marriage-before-love',
        label: '先婚后爱',
        hint: '共同生活、关系协商、承诺逐渐成真',
        group: 'romance-tension',
        genre: '爱情',
        tag: '先婚后爱',
        direction: '交代成年双方进入婚姻的具体原因和各自知情状态，通过共同生活、边界协商与承担责任逐渐建立感情；婚姻身份不替代同意，情感变化由持续行动支持。'
    },
    {
        key: 'workplace-romance',
        label: '职场恋情',
        hint: '职业合作、身份边界、公开与保密',
        group: 'romance-tension',
        genre: '爱情',
        tag: '职场恋情',
        direction: '建立成年人的工作职责、利益关系和组织规则，让合作与竞争影响情感发展；交代公开关系的职业代价，若存在上下级关系，应具体处理权力差异与拒绝空间。'
    },
    {
        key: 'contract-romance',
        label: '契约爱情',
        hint: '约定关系、真实动心、契约与自由',
        group: 'romance-tension',
        genre: '爱情',
        tag: '契约爱情',
        direction: '明确成年双方约定关系的目的、期限、边界和退出条件，让真实情感通过超出最低义务的主动行动发生；契约不强制亲密，关系转变需要重新协商与共同选择。'
    },
    {
        key: 'illicit-affair-romance',
        label: '不伦之恋',
        hint: '成年人的既有承诺、越界吸引与伦理代价',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '不伦之恋',
        direction: '以非亲属成年人在既有婚恋承诺或社会角色冲突中的越界吸引展开，分别交代各方知情状态、欲望和责任；秘密、坦白与选择留下持续的情感和现实后果。'
    },
    {
        key: 'extramarital-affair',
        label: '婚外情',
        hint: '婚姻之外的关系、秘密、家庭与选择',
        group: 'relationship-ethics',
        genre: '家庭',
        tag: '婚外情',
        direction: '明确成年婚姻双方的关系历史、婚外关系的知情范围和现实条件，各方都有独立视角；秘密维持、揭露和后续选择需要行为与后果支撑，不能只把伴侣写成剧情障碍。'
    },
    {
        key: 'secret-adult-romance',
        label: '秘密恋情',
        hint: '隐瞒关系、公开风险、共同决定',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '秘密恋情',
        direction: '为成年恋人保密的原因、共同约定和公开代价建立具体事实，区分双方同意的隐私与欺骗；泄密或坦白改变行动条件，角色对是否公开有真实选择。'
    },
    {
        key: 'love-triangle',
        label: '三角恋',
        hint: '三方吸引、选择竞争、各自的情感立场',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '三角恋',
        direction: '为三位成年角色分别设定吸引对象、关系期待、知情状态和底线；每条关系都有具体相处与选择，拒绝和退出也产生推进，避免把任一方只写成争夺奖品或障碍。'
    },
    {
        key: 'complex-multiple-romance',
        label: '多角关系',
        hint: '交错欲望、多方承诺、复杂关系网络',
        group: 'relationship-ethics',
        genre: '爱情',
        tag: '多角关系',
        direction: '先建立成年角色之间清楚的吸引、承诺与知情关系图，再通过行动改变关系网络；每个人保有关系之外的目标，新增关系必须带来具体冲突与后果。'
    },
    {
        key: 'open-relationship',
        label: '开放式关系',
        hint: '知情同意、关系约定、嫉妒与信任',
        group: 'relationship-ethics',
        genre: '剧情',
        tag: '开放式关系',
        direction: '所有参与者均为知情自愿的成年人，具体交代开放关系的约定、沟通方式和可撤回的边界；嫉妒、信任及变化来自人物差异，区分共同约定与背叛隐瞒。'
    },
    {
        key: 'divorce-and-new-beginnings',
        label: '离婚与新生',
        hint: '关系结束、生活重建、再次爱人与自我',
        group: 'relationship-ethics',
        genre: '家庭',
        tag: '离婚与新生',
        direction: '让成年角色面对婚姻结束的情感、经济和家庭安排，通过具体决定重建独立生活；新关系可以参与成长，但不替代自我选择，也不自动抹平旧关系责任。'
    },
    {
        key: 'partner-trust-crisis',
        label: '伴侣信任危机',
        hint: '隐瞒与猜疑、事实核查、重建或告别',
        group: 'relationship-ethics',
        genre: '剧情',
        tag: '伴侣信任危机',
        direction: '为成年伴侣的猜疑提供可核查事件与各自掌握的信息，区分误解、隐瞒和已证实背叛；信任重建需要透明行为与持续改变，不能以一句解释清除全部代价。'
    },
    {
        key: 'same-sex-romance',
        label: '同性恋情',
        hint: '同性成年伴侣、双向吸引、成熟爱情',
        group: 'queer-love',
        genre: '爱情',
        tag: '同性恋情',
        direction: '忠实保留成年同性伴侣的性别、吸引与关系设定，赋予双方具体欲望、独立事业和情感主体性；关系可甜蜜、复杂或充满张力，冲突不必只围绕身份歧视。'
    },
    {
        key: 'men-loving-men-romance',
        label: '男男爱情',
        hint: '成年男性恋人、情感表达、亲密与承诺',
        group: 'queer-love',
        genre: '爱情',
        tag: '男男爱情',
        direction: '主角为明确成年的男性恋人，保持双方性别、吸引和关系连续；从各自性格、生活目标及相处行动建立亲密，避免将角色固定为替代异性恋性别位置的刻板模板。'
    },
    {
        key: 'women-loving-women-romance',
        label: '女女爱情',
        hint: '成年女性恋人、主体欲望、双向选择',
        group: 'queer-love',
        genre: '爱情',
        tag: '女女爱情',
        direction: '主角为明确成年的女性恋人，双方都拥有欲望、选择权和关系之外的目标；吸引、亲密与分歧通过各自视角和行动推进，不能将爱情降格为供旁人观看的装饰。'
    },
    {
        key: 'bisexual-romance',
        label: '双性恋爱情',
        hint: '身份连续、多元吸引、具体关系选择',
        group: 'queer-love',
        genre: '爱情',
        tag: '双性恋爱情',
        direction: '保留成年角色的双性恋认同，不因当前伴侣性别改写其性取向；忠诚、嫉妒与关系约定来自具体人物选择，不将双性恋自动等同于滥情、欺骗或无法承诺。'
    },
    {
        key: 'transgender-romance',
        label: '跨性别爱情',
        hint: '性别认同、平等亲密、被理解与选择',
        group: 'queer-love',
        genre: '爱情',
        tag: '跨性别爱情',
        direction: '尊重明确成年角色的性别认同、称谓和自我表达，分别交代伴侣的吸引与关系目标；爱情发展通过平等相处和选择推进，不把跨性别身份写成欺骗式反转或猎奇揭露。'
    },
    {
        key: 'queer-romance',
        label: '酷儿爱情',
        hint: '多元性别、关系表达、自主定义亲密',
        group: 'queer-love',
        genre: '爱情',
        tag: '酷儿爱情',
        direction: '跟随成年酷儿角色自主定义身份与亲密关系，忠实保留明确设定的性别、称谓和吸引；让具体性格、生活处境与相处选择构成冲突，避免用身份标签代替人物。'
    },
    {
        key: 'coming-out-self-acceptance',
        label: '出柜与自我接纳',
        hint: '公开身份、关系支持、生活中的自主决定',
        group: 'queer-love',
        genre: '剧情',
        tag: '出柜与自我接纳',
        direction: '围绕成年角色是否、何时以及向谁公开身份的自主决定展开，呈现现实处境、支持关系与情感代价；接纳不以公开身份为唯一标准，亲密伴侣不能强迫替他人出柜。'
    },
    {
        key: 'dark-revenge',
        label: '暗黑复仇',
        hint: '背叛、策略反击、以牙还牙的代价',
        group: 'dark-conflict',
        genre: '复仇 / 逆袭',
        tag: '暗黑复仇',
        direction: { prompt: '用明确伤害、策略选择、权力转移与反击后果组织复仇，保留主角底线的变化和受牵连者视角；升级依赖因果而非重复羞辱。' }.prompt
    },
    {
        key: 'violence-aesthetics',
        label: '暴力美学',
        hint: '动势节奏、强烈对峙、行动余波',
        group: 'dark-conflict',
        genre: '动作',
        tag: '暴力美学',
        direction: { prompt: '暴力美学通过清楚的动作目标、空间轴线、节奏、剪影与冲击反应表现；交代受阻、策略、体力与行动后果，强度服务人物选择，不靠堆砌伤口细节推进。' }.prompt
    },
    {
        key: 'underworld-betrayal',
        label: '黑帮背叛',
        hint: '派系利益、忠诚试探、地下秩序',
        group: 'dark-conflict',
        genre: '犯罪',
        tag: '黑帮背叛',
        direction: { prompt: '建立具体派系、收入来源、利益规则和个人忠诚，背叛有可理解动机与已铺垫机会；保留犯罪行为的受害者和法律后果，不把所有冲突简化为随机枪战。' }.prompt
    },
    {
        key: 'assassin-dilemma',
        label: '杀手困境',
        hint: '任务代价、身份追逐、道德底线',
        group: 'dark-conflict',
        genre: '动作',
        tag: '杀手困境',
        direction: { prompt: '明确虚构任务、职业限制和追逐双方的信息范围，用身份暴露、资源受限与道德选择推动行动；搏斗和追逐保持空间及受伤状态连续。' }.prompt
    },
    {
        key: 'antihero-descent',
        label: '反英雄堕落',
        hint: '欲望驱动、底线退让、不可逆代价',
        group: 'dark-conflict',
        genre: '剧情',
        tag: '反英雄堕落',
        direction: { prompt: '逐步展示反英雄为具体目标牺牲底线的选择链，每次退让带来资源收益与人物代价；保留受影响者和可选择的替代路径，不靠标签宣告人物黑化。' }.prompt
    },
    {
        key: 'moral-gray-zone',
        label: '道德灰区',
        hint: '两难抉择、利益责任、没有轻易答案',
        group: 'dark-conflict',
        genre: '剧情',
        tag: '道德灰区',
        direction: { prompt: '构建两种可理解却不兼容的责任或利益，给各方具体需求和代价；通过难以撤回的行动及后果呈现两难，不用最终说教抹平冲突。' }.prompt
    },
    {
        key: 'dark-political-intrigue',
        label: '暗黑权谋',
        hint: '结盟背叛、资源交换、规则之外',
        group: 'dark-conflict',
        genre: '权谋',
        tag: '暗黑权谋',
        direction: { prompt: '建立资源、制度、派系和可验证的筹码；结盟、交易与背叛都有代价及各自知情边界，权力变化通过执行结果呈现而非反派解释整套阴谋。' }.prompt
    },
    {
        key: 'dystopian-rebellion',
        label: '反乌托邦反抗',
        hint: '监视秩序、自由代价、群体选择',
        group: 'dark-conflict',
        genre: '科幻',
        tag: '反乌托邦反抗',
        direction: { prompt: '先建立压迫制度的运作、资源依赖和监视限制，再让人物选择带来可信反制；反抗组织有内部利益和行动代价，技术能力不得临时无限升级。' }.prompt
    },
    {
        key: 'dark-supernatural-pact',
        label: '暗黑契约',
        hint: '愿望代价、超自然规则、命运交易',
        group: 'dark-conflict',
        genre: '超自然',
        tag: '暗黑契约',
        direction: { prompt: '预先建立虚构契约的条件、能力边界、解除方式和代价，愿望兑现改变具体处境；反转通过既定规则和人物决定成立，不能临时增加万能力量。' }.prompt
    },
    {
        key: 'survival-death-game',
        label: '生存博弈',
        hint: '封闭规则、结盟背叛、伦理抉择',
        group: 'dark-conflict',
        genre: '末日 / 生存',
        tag: '生存博弈',
        direction: { prompt: '提前建立封闭环境、资源与竞赛规则，结盟和背叛取决于各自信息与利益；危险升级有因果与退出限制，保留救助、拒绝和团队抉择的后果。' }.prompt
    },
    {
        key: 'psychological-thriller',
        label: '心理惊悚',
        hint: '有限视点、知觉疑云、真实威胁',
        group: 'fear-mystery',
        genre: '惊悚',
        tag: '心理惊悚',
        direction: { prompt: '固定客观事实与有限视点，区分记忆、幻觉、猜测和已证实事件；以可信威胁、时间压力和角色应对升级惊悚，揭示能回查铺垫。' }.prompt
    },
    {
        key: 'domestic-paranoia',
        label: '家庭惊悚',
        hint: '熟悉空间、枕边威胁、失去安全感',
        group: 'fear-mystery',
        genre: '惊悚',
        tag: '家庭惊悚',
        direction: { prompt: '为家庭环境建立明确门窗、钥匙、通信和人物出入关系；让日常异常引发具体核查和选择，威胁升级保留空间连续与人物知情边界。' }.prompt
    },
    {
        key: 'folk-horror',
        label: '民俗恐怖',
        hint: '地方传说、禁忌、乡野异闻',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '民俗恐怖',
        direction: { prompt: '选择一种明确地方传统与虚构超自然规则，日常习俗和恐怖事件分开；以具体禁忌、观察、试探和后果推进，避免混合无关民族或将现实信仰整体当作邪恶。' }.prompt
    },
    {
        key: 'haunted-house',
        label: '古宅幽灵',
        hint: '封闭地理、旧事线索、幽灵悬念',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '古宅幽灵',
        direction: { prompt: '建立古宅空间、旧事线索和幽灵出现的可持续规则；人物主动核查与应对，门窗、道具、停电和出入状态连续，惊吓带来实际信息或行动变化。' }.prompt
    },
    {
        key: 'cosmic-horror',
        label: '宇宙恐怖',
        hint: '巨大未知、认识边界、渺小与失控',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '宇宙恐怖',
        direction: { prompt: '从有限可观察异常建立巨大未知，区分事实、研究推论与恐惧；保持尺度、通讯和技术限制，未知可以留白但已发生事件仍有一致因果。' }.prompt
    },
    {
        key: 'creature-survival',
        label: '怪物追逃',
        hint: '威胁规则、逃生路线、团队求生',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '怪物追逃',
        direction: { prompt: '建立怪物可观察的能力与限制、逃生路线和队伍资源，追逐通过策略与受阻升级；速度、距离、体力和伤势保持连续，不靠随机瞬移威胁角色。' }.prompt
    },
    {
        key: 'liminal-horror',
        label: '阈限空间',
        hint: '空置场所、日常失序、迷路与隔绝',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '阈限空间',
        direction: { prompt: '以空置过渡空间的具体结构、重复物和细微异常建立不安，人物的寻找出口与核查行为推动变化；若空间改变，先建立可观察的梦境或超自然规则。' }.prompt
    },
    {
        key: 'found-footage-horror',
        label: '伪纪录恐怖',
        hint: '受限记录、画外声音、证据片段',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '伪纪录恐怖',
        direction: { prompt: '给摄影、录音或监控记录合理持有人、时长和盲区，记录内容与未拍到的推断分开；发现顺序和设备状态连续，危险事件改变人物行动。' }.prompt
    },
    {
        key: 'body-transformation-horror',
        label: '异化恐怖',
        hint: '身体与身份、失控变化、异质存在',
        group: 'fear-mystery',
        genre: '恐怖',
        tag: '异化恐怖',
        direction: { prompt: '围绕虚构异化的身份、感知或能力变化及其代价推进，预先建立变化规则和阶段；以行为、轮廓、声音、环境反应和失去自主权的恐惧呈现，不靠反复器官细节替代情节。' }.prompt
    },
    {
        key: 'occult-investigation',
        label: '灵异调查',
        hint: '异常证据、传闻辨析、规则破局',
        group: 'fear-mystery',
        genre: '悬疑 / 推理',
        tag: '灵异调查',
        direction: { prompt: '分别记录异常现象、证词、自然解释和已证实超自然事实，调查通过可回查观察与试验推进；最终解释遵循已建立规则，不以突然出现的万能仪式收尾。' }.prompt
    },
    {
        key: 'nightmare-reality',
        label: '噩梦与现实',
        hint: '梦境规则、现实锚点、心理裂缝',
        group: 'fear-mystery',
        genre: '惊悚',
        tag: '噩梦与现实',
        direction: { prompt: '建立现实锚点、梦境进入与退出依据及一致的异常规则；人物记忆与现实事实分别记录，反转可重新解释已展示线索，不能为气氛任意重置时间与事件。' }.prompt
    },
    {
        key: 'serial-case-mystery',
        label: '连环案件',
        hint: '关联线索、罪犯动机、时间压力',
        group: 'fear-mystery',
        genre: '犯罪',
        tag: '连环案件',
        direction: { prompt: '预设案件关联的真实机制、时间线、动机和证据链，调查权限与信息获取符合设定；每案新增可行动线索与人物代价，不靠任意增加受害者拖长故事。' }.prompt
    }
]

export function getStoryThemePreset(keyOrTag: string | null | undefined): StoryThemePreset | undefined {
    return STORY_THEME_PRESETS.find(theme => theme.key === keyOrTag || theme.tag === keyOrTag)
}

/** Preserve authored tags while avoiding duplicate recipes or repeated directions. */
export function formatStoryThemeDirections(tags: readonly string[] = []): string {
    const selected = new Map<string, StoryThemePreset>()
    for (const tag of tags) {
        const theme = getStoryThemePreset(tag)
        if (theme) selected.set(theme.key, theme)
    }
    return [...selected.values()].map(theme => `题材「${theme.label}」：${theme.direction}`).join('\n')
}
