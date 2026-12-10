export type CreatorInspiration = {
    id: string
    mode: 'image' | 'video'
    title: string
    description: string
    prompt: string
    ratio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4'
    duration?: number
    styleKey: string
}

export const CREATOR_INSPIRATIONS: readonly CreatorInspiration[] = [
    {
        id: 'image-product',
        mode: 'image',
        title: '商品大片',
        description: '从一件商品开始，打造有质感的广告主视觉。',
        prompt: 'Create a premium commercial photograph of a matte ceramic perfume bottle on a warm stone pedestal. Frame the product at a three-quarter angle with generous negative space on the right. Soft window light from the upper left reveals the material texture; a subtle rim light separates the silhouette from the cream background. Keep the product shape coherent, reflections natural and the composition minimal. If product reference images are attached, use that product instead and preserve its shape, colors and visible label. No added text.',
        ratio: '1:1',
        styleKey: 'cinematic'
    },
    {
        id: 'image-poster',
        mode: 'image',
        title: '创意海报',
        description: '明确标题、配色与留白，做一张醒目的活动海报。',
        prompt: 'Design a vertical exhibition poster for a futuristic night market. Use one striking central scene: a small illuminated food stall in a rain-soaked neon city. Build a clear hierarchy with the exact headline "NIGHT MARKET" at the top, in bold geometric lettering, and the exact subtitle "After dark, a new world opens" below it. Use deep indigo, electric cyan and a restrained warm orange accent. Keep the text legible, the margins generous and the lower section uncluttered. Do not add other words.',
        ratio: '3:4',
        styleKey: 'cyberpunk'
    },
    {
        id: 'image-portrait',
        mode: 'image',
        title: '电影感人像',
        description: '用镜头、光线与情绪，塑造有故事的人物。',
        prompt: "A cinematic medium-close portrait of a young ceramic artist pausing beside a workshop window at dawn. The subject looks just past the camera with a calm, thoughtful expression. Soft side light reveals natural skin texture, subtle fabric detail and a few traces of clay on the hands. Use an 85mm portrait lens look, a gently blurred workshop background and restrained warm colors. If a person reference is attached, retain that person's facial features, hairstyle and distinctive appearance. Keep the pose relaxed and anatomically natural. No text.",
        ratio: '3:4',
        styleKey: 'cinematic'
    },
    {
        id: 'image-character',
        mode: 'image',
        title: '角色设定',
        description: '把外貌与服装说明白，为后续分镜建立参考。',
        prompt: 'Create an original anime character reference sheet for a young traveling botanist with short dark hair, round glasses, a sage-green field jacket, a tan satchel and sturdy boots. Show three clearly separated full-body views of the same character: front, three-quarter and back. Keep the face, height, hairstyle, clothing design and colors consistent across the views. Use a plain warm-white background, even diffuse lighting and clean linework. The character stands in a neutral pose with the complete body visible. No captions or decorative scenery.',
        ratio: '16:9',
        styleKey: 'anime'
    },
    {
        id: 'image-interior',
        mode: 'image',
        title: '空间改造',
        description: '保留房间结构，用材质与光线探索新的家居风格。',
        prompt: 'Visualize a quiet living room with pale oak furniture, a low cream linen sofa, a textured wool rug and one leafy plant beside a large window. Use soft afternoon daylight, warm neutral colors and realistic material textures. Frame the room from eye level with straight architectural lines and natural proportions. If a room reference is attached, retain its camera angle, walls, windows, doors and room dimensions; change only the furniture, finishes and decor. Keep the circulation space practical. No people or text.',
        ratio: '4:3',
        styleKey: 'cinematic'
    },
    {
        id: 'image-storyboard',
        mode: 'image',
        title: '故事分镜',
        description: '用四格画面梳理动作，让故事从画面开始。',
        prompt: 'Create one watercolor storyboard sheet with four equal panels in a clear two-by-two grid, read left to right and top to bottom. Tell a simple story about a child in a yellow raincoat returning a lost red umbrella: first the child notices it on a park bench, then picks it up, then approaches an elderly person waiting by the gate, and finally hands it back with a smile. Keep the same character designs, clothes, umbrella and rainy park setting in every panel. Use one readable action per panel, delicate paper texture and soft muted colors. Separate the panels with narrow white gutters. No written dialogue or captions.',
        ratio: '16:9',
        styleKey: 'watercolor'
    },
    {
        id: 'video-product',
        mode: 'video',
        title: '商品广告',
        description: '一个清晰的运镜，展示商品的轮廓与细节。',
        prompt: 'A single continuous premium product shot of a ceramic perfume bottle standing on a warm stone pedestal. Begin at a three-quarter view and slowly dolly closer while moving slightly to the right, revealing the bottle silhouette and material texture. The product remains stationary and fully recognizable, with stable proportions and a readable label if present. Soft studio highlights move naturally across its surface. If a product image is attached, use it as the product appearance reference. Keep the background minimal. Gentle room ambience, no speech, no added text and no cuts.',
        ratio: '9:16',
        duration: 5,
        styleKey: 'cinematic'
    },
    {
        id: 'video-reel',
        mode: 'video',
        title: '竖屏氛围',
        description: '让画面从第一秒就有吸引力，适合社交短视频。',
        prompt: 'A vertical cinematic shot of a lone cyclist stopped beneath a glowing night-market sign on a rain-soaked city street. Start close to a neon reflection in a puddle, then smoothly tilt upward to reveal the cyclist and the luminous street beyond. The cyclist makes one small natural movement, adjusting a hand on the handlebar. Keep the bicycle geometry, person and street layout stable. Use deep indigo shadows, cyan reflections and a warm orange focal light. Soft rain and distant city ambience. No dialogue, no added text and no cuts.',
        ratio: '9:16',
        duration: 5,
        styleKey: 'cyberpunk'
    },
    {
        id: 'video-cinematic',
        mode: 'video',
        title: '电影镜头',
        description: '把主体动作与镜头运动分开描述，拍出叙事感。',
        prompt: "One continuous cinematic medium shot of a traveler in a dark coat standing on an empty train platform at dawn. The traveler slowly turns toward the distant sound of an approaching train, ending in a quiet three-quarter profile. The camera performs a gentle, steady push in. Cool morning haze and a narrow band of warm sunrise light create depth. Keep the face, coat, posture and platform architecture consistent. If a person reference is attached, preserve that person's appearance. Distant rail sounds and light wind, no speech, no subtitles and no cuts.",
        ratio: '16:9',
        duration: 5,
        styleKey: 'cinematic'
    },
    {
        id: 'video-character',
        mode: 'video',
        title: '角色小剧场',
        description: '用一个简单动作，让原创角色活起来。',
        prompt: 'A charming handmade clay character, a small fox wearing a blue scarf, sits at a wooden kitchen table. In one clear action, the fox lifts a tiny mug with both paws, smells the warm drink and smiles. Keep the character face, scarf, paws, mug and table layout consistent. Use tactile clay textures, gentle stop-motion movement and soft morning window light. The camera stays in a fixed medium shot throughout. If a character image is attached, use its character design instead while preserving the simple action. Quiet kitchen ambience, no speech, no text and no cuts.',
        ratio: '9:16',
        duration: 5,
        styleKey: 'claymation'
    },
    {
        id: 'video-travel',
        mode: 'video',
        title: '山河漫游',
        description: '用前景、远景与缓慢运镜，建立开阔的空间感。',
        prompt: 'A serene Chinese ink-wash landscape of misty mountains, a quiet river and a small wooden boat. In a single continuous shot, the camera glides slowly forward above the river, with a dark pine branch in the near foreground creating gentle parallax against the distant peaks. The boat moves gradually with the current and a thin layer of mist drifts between the mountains. Preserve the hand-painted ink edges, delicate paper texture and restrained monochrome palette throughout. Quiet flowing water and light wind, no speech, no text and no cuts.',
        ratio: '16:9',
        duration: 5,
        styleKey: 'chinese-ink'
    },
    {
        id: 'video-food',
        mode: 'video',
        title: '美食特写',
        description: '把热气、质感与一个动作，变成诱人的美食镜头。',
        prompt: 'A continuous close-up food shot of a bowl of fresh ramen on a dark wooden counter. A pair of chopsticks slowly lifts one small bundle of noodles above the bowl while delicate steam rises naturally. Keep the bowl, toppings and counter stable, with coherent noodle strands and realistic gravity. Warm side light reveals the broth sheen and noodle texture. The camera makes a very slow push in without changing angle. Soft kitchen ambience and a gentle simmer, no speech, no hands entering unexpectedly, no text and no cuts.',
        ratio: '9:16',
        duration: 5,
        styleKey: 'cinematic'
    }
]

export function getCreatorInspirations(mode: CreatorInspiration['mode']): readonly CreatorInspiration[] {
    return CREATOR_INSPIRATIONS.filter(inspiration => inspiration.mode === mode)
}

/** Append a complete instruction without clipping the creator's existing draft. */
export function appendCreatorPrompt(prompt: string, instruction: string, exclusiveInstructions: readonly string[] = [], maxLength = 4000): string {
    const addition = instruction.trim()
    if (!addition) return prompt
    // Replace only complete directions inserted by our camera controls. Freeform
    // text and any other style instructions remain the creator's own content.
    const replacedInstructions = new Set(exclusiveInstructions.filter(previous => previous !== addition))
    const draft = prompt
        .split('\n')
        .filter(line => !replacedInstructions.has(line.endsWith('\r') ? line.slice(0, -1) : line))
        .join('\n')
    if (draft.includes(addition)) return draft
    const separator = draft && !draft.endsWith('\n') ? '\n' : ''
    const combined = `${draft}${separator}${addition}`
    return combined.length <= maxLength ? combined : prompt
}
