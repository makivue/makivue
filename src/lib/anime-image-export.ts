import type { AnimeCharacterDocument } from './anime-character-card'

export type AnimeExportImage = File
export type AnimeComicLayout = 'grid' | 'vertical'
type AnimeShotDocument = { id: string; title: string; dialogue: string }
export const ANIME_EXPORT_PAGE_SIZE = 4
const FONT = '"Noto Sans SC", "PingFang SC", "Hiragino Sans", system-ui, sans-serif'

/** Wrap measured text, preserving deliberate line breaks and all authored words. */
export function animeWrapText(text: string, maxWidth: number, measure: (value: string) => number): string[] {
    const lines: string[] = []
    for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
        if (!paragraph) {
            lines.push('')
            continue
        }
        let line = ''
        for (const word of paragraph.match(/[^\s\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+[ \t]*|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[ \t]+/gu) ?? [paragraph]) {
            if (line && measure(line + word) > maxWidth) {
                lines.push(line.trimEnd())
                line = ''
            }
            if (measure(word) > maxWidth) {
                for (const letter of word) {
                    if (line && measure(line + letter) > maxWidth) {
                        lines.push(line.trimEnd())
                        line = ''
                    }
                    line += letter
                }
            } else line += word
        }
        if (line) lines.push(line.trimEnd())
    }
    return lines.length ? lines : ['']
}

export function animeComicPageCount(shots: Pick<AnimeShotDocument, 'id'>[]) {
    return Math.max(1, Math.ceil(shots.length / ANIME_EXPORT_PAGE_SIZE))
}

export function animeReactionCrop(width: number, height: number, columns: 2 | 3, index: number, insetPercent: number) {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || !Number.isInteger(index) || index < 0 || index > 5) throw new Error('Invalid reaction sheet dimensions')
    if (columns !== 2 && columns !== 3) throw new Error('Unsupported reaction sheet layout')
    const rows = 6 / columns
    const cellWidth = width / columns
    const cellHeight = height / rows
    const inset = Math.max(0, Math.min(20, Number.isFinite(insetPercent) ? insetPercent : 0)) / 100
    return {
        x: (index % columns) * cellWidth + cellWidth * inset,
        y: Math.floor(index / columns) * cellHeight + cellHeight * inset,
        width: cellWidth * (1 - inset * 2),
        height: cellHeight * (1 - inset * 2)
    }
}

/** Accept browser-selected files only. Export never fetches a URL or uploads the artwork. */
async function loadImage(file: File) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) throw new Error('请选择不超过 20MB 的 JPG、PNG 或 WebP 图片')
    const url = URL.createObjectURL(file)
    const release = () => URL.revokeObjectURL(url)
    try {
        const image = new Image()
        image.src = url
        await image.decode()
        if (image.naturalWidth * image.naturalHeight > 40_000_000) throw new Error('图片分辨率过大')
        return { image, release }
    } catch (error) {
        release()
        throw error
    }
}

function createCanvas(width: number, height: number) {
    if (height > 16_000) throw new Error('This page has too much text. Shorten the dialogue or export fewer panels.')
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) throw new Error('This browser cannot export images')
    return { canvas, context }
}

function contain(context: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, width: number, height: number) {
    const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight)
    const w = image.naturalWidth * scale
    const h = image.naturalHeight * scale
    context.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h)
}

function textLines(context: CanvasRenderingContext2D, lines: string[], x: number, y: number, lineHeight: number) {
    lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight))
}

async function png(canvas: HTMLCanvasElement): Promise<Blob> {
    return new Promise((resolve, reject) => canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('PNG export failed'))), 'image/png'))
}

/** Preserve an image's full composition while making a downloadable PNG. */
export async function renderAnimeSingleImage(source: AnimeExportImage): Promise<Blob> {
    const loaded = await loadImage(source)
    try {
        const { canvas, context } = createCanvas(loaded.image.naturalWidth, loaded.image.naturalHeight)
        context.drawImage(loaded.image, 0, 0)
        return await png(canvas)
    } finally {
        loaded.release()
    }
}

export async function renderAnimeComicPage(options: {
    title: string
    credit: string
    shots: Pick<AnimeShotDocument, 'id' | 'title' | 'dialogue'>[]
    images: Record<string, AnimeExportImage>
    layout: AnimeComicLayout
    page: number
    pageCount: number
}): Promise<Blob> {
    const columns = options.layout === 'grid' ? 2 : 1
    const width = 1200
    const gap = 28
    const margin = 48
    const panelWidth = (width - margin * 2 - gap * (columns - 1)) / columns
    const imageHeight = columns === 2 ? 450 : 620
    const probe = createCanvas(1, 1).context
    probe.font = `24px ${FONT}`
    const panels = options.shots.map(shot => {
        probe.font = `24px ${FONT}`
        const lines = animeWrapText(shot.dialogue, panelWidth - 40, value => probe.measureText(value).width)
        probe.font = `bold 24px ${FONT}`
        const heading = animeWrapText(shot.title, panelWidth - 40, value => probe.measureText(value).width)
        return { shot, lines, heading }
    })
    const rowHeights = Array.from({ length: Math.ceil(panels.length / columns) }, (_, row) =>
        Math.max(...panels.slice(row * columns, (row + 1) * columns).map(panel => imageHeight + 52 + panel.heading.length * 32 + (panel.shot.dialogue ? panel.lines.length * 34 + 16 : 0)))
    )
    probe.font = `bold 38px ${FONT}`
    const titleLines = animeWrapText(options.title || 'Comic', width - margin * 2, value => probe.measureText(value).width)
    const headerHeight = Math.max(150, titleLines.length * 48 + 72)
    const { canvas, context } = createCanvas(width, headerHeight + rowHeights.reduce((total, height) => total + height + gap, 0) + 80)
    context.fillStyle = '#f8fbfd'
    context.fillRect(0, 0, width, canvas.height)
    context.textBaseline = 'top'
    context.fillStyle = '#203d52'
    context.font = `bold 38px ${FONT}`
    textLines(context, titleLines, margin, 38, 48)
    let y = headerHeight
    for (let row = 0; row < rowHeights.length; row++) {
        for (let column = 0; column < columns; column++) {
            const panel = panels[row * columns + column]
            if (!panel) continue
            const source = options.images[panel.shot.id]
            if (!source) throw new Error('Every panel on this page needs an image')
            const { image, release } = await loadImage(source)
            const x = margin + column * (panelWidth + gap)
            try {
                context.fillStyle = '#ffffff'
                context.fillRect(x, y, panelWidth, rowHeights[row])
                contain(context, image, x + 2, y + 2, panelWidth - 4, imageHeight - 4)
                context.strokeStyle = '#bdcfda'
                context.lineWidth = 2
                context.strokeRect(x, y, panelWidth, rowHeights[row])
                context.fillStyle = '#2d536a'
                context.font = `bold 24px ${FONT}`
                textLines(context, panel.heading, x + 20, y + imageHeight + 20, 32)
                if (panel.shot.dialogue) {
                    context.font = `24px ${FONT}`
                    context.fillStyle = '#314b5b'
                    textLines(context, panel.lines, x + 20, y + imageHeight + 36 + panel.heading.length * 32, 34)
                }
            } finally {
                release()
            }
        }
        y += rowHeights[row] + gap
    }
    context.fillStyle = '#5c7688'
    context.font = `20px ${FONT}`
    context.fillText(`${options.page + 1} / ${options.pageCount}`, margin, canvas.height - 54)
    context.textAlign = 'right'
    context.fillText(options.credit.slice(0, 80), width - margin, canvas.height - 54, width - margin * 2 - 120)
    return png(canvas)
}

export async function renderAnimeCharacterCard(character: AnimeCharacterDocument, source: AnimeExportImage, credit: string, zh = false): Promise<Blob> {
    const probe = createCanvas(1, 1).context
    probe.font = `26px ${FONT}`
    const sections = [
        [zh ? '外观设定' : 'APPEARANCE', character.appearance],
        [zh ? '角色性格' : 'PERSONALITY', character.personality],
        [zh ? '目标与动机' : 'GOAL', character.motivation],
        [zh ? '声音方向' : 'VOICE', character.voice],
        [zh ? '固定细节' : 'KEEP CONSISTENT', character.lockedDetails]
    ].filter(([, text]) => text.trim())
    const rows = sections.map(([heading, text]) => ({ heading, lines: animeWrapText(text, 1032, value => probe.measureText(value).width) }))
    probe.font = `bold 48px ${FONT}`
    const nameLines = animeWrapText(character.name || 'OC', 1060, value => probe.measureText(value).width)
    const pictureTop = Math.max(218, 120 + nameLines.length * 58)
    const height = pictureTop + 822 + rows.reduce((total, row) => total + 70 + row.lines.length * 38, 0)
    const { canvas, context } = createCanvas(1200, height)
    const { image, release } = await loadImage(source)
    try {
        context.fillStyle = '#f4f9fc'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#1489ae'
        context.fillRect(0, 0, 16, canvas.height)
        context.textBaseline = 'top'
        context.fillStyle = '#247994'
        context.font = `22px ${FONT}`
        context.fillText(zh ? '原创角色档案 · ORIGINAL CHARACTER' : 'ORIGINAL CHARACTER', 64, 48)
        context.fillStyle = '#22485f'
        context.font = `bold 48px ${FONT}`
        textLines(
            context,
            animeWrapText(character.name || 'OC', 1060, value => context.measureText(value).width),
            64,
            90,
            58
        )
        context.fillStyle = '#ffffff'
        context.fillRect(64, pictureTop, 1072, 680)
        contain(context, image, 64, pictureTop, 1072, 680)
        let y = pictureTop + 722
        for (const row of rows) {
            context.fillStyle = '#23819f'
            context.font = `bold 20px ${FONT}`
            context.fillText(row.heading, 84, y)
            context.fillStyle = '#315166'
            context.font = `26px ${FONT}`
            textLines(context, row.lines, 84, y + 36, 38)
            y += 70 + row.lines.length * 38
        }
        context.fillStyle = '#718c9c'
        context.font = `20px ${FONT}`
        context.fillText(credit.slice(0, 80), 84, height - 48, 1032)
        return png(canvas)
    } finally {
        release()
    }
}

export async function renderAnimeReaction(source: AnimeExportImage, columns: 2 | 3, index: number, insetPercent: number): Promise<Blob> {
    const { image, release } = await loadImage(source)
    try {
        const crop = animeReactionCrop(image.naturalWidth, image.naturalHeight, columns, index, insetPercent)
        const { canvas, context } = createCanvas(512, 512)
        const scale = Math.min(512 / crop.width, 512 / crop.height)
        const width = crop.width * scale
        const height = crop.height * scale
        context.drawImage(image, crop.x, crop.y, crop.width, crop.height, (512 - width) / 2, (512 - height) / 2, width, height)
        return png(canvas)
    } finally {
        release()
    }
}

export function downloadAnimeImage(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
