// Only remove a line ending from the reading copy when consecutive lines give
// evidence of a fixed-column Chinese prose export. Never normalize the source.
const heading = /^(?:第\s*[\d０-９一二三四五六七八九十百千万两零〇]+\s*[集章回幕节]|(?:episode|chapter)\s+\d+\b|(?:作者|书名|标题|author|title)\s*[:：]|《[^》]+》$)/i
const structured =
    /^(?:[【\[（(“「『"#>*|△▲●•※`~]|[-+](?:\s|[-+])|\d+\s*(?:[-－—]\s*\d+|[.)、]\s*)|(?:内景|外景|场景|分镜|镜头|画面|转场|淡入|淡出)\s*(?:\d|[一二三四五六七八九十：:]|$)|(?:INT\.|EXT\.|INT\/EXT\.|SCENE\b|SHOT\b)|[^：:，。！？!?；;、]{1,40}[:：])/i
const terminal = /[。！？!?；;：:….”’」』）)】\]]\s*$/u
const han = /\p{Script=Han}/u
const widthTolerance = 5 // columns, allowing for punctuation and mixed-width characters

function columns(line: string) {
    let width = 0
    for (const char of line) width += char.codePointAt(0)! > 0xff ? 2 : 1
    return width
}

function canJoin(line: string, next: string) {
    // Keep sentence boundaries, explicit Markdown breaks and ambiguous splits
    // between letters/digits (a word, two words and a number need different handling).
    return !terminal.test(line) && !/(?: {2}|\\)$/.test(line) && han.test(line) && han.test(next) && !(/[\da-z]$/i.test(line) && /^[\da-z]/i.test(next))
}

/** Returns the source unchanged when there is no confident reading-only improvement. */
export function formatImportedReadingText(source: string): string {
    const parts = source.split(/(\r\n?|\n)/)
    if (parts.length < 5) return source

    // Even slots are lines; odd slots retain the exact original separators.
    function formatParagraph(start: number, end: number) {
        if (end - start < 5) return
        let prose = false
        for (let i = start; i < end && !prose; i += 2) prose = /[，。！？；]/.test(parts[i])
        if (!prose) return
        let i = start
        while (i + 4 < end) {
            const width = columns(parts[i])
            const closeToWidth = (line: string) => Math.abs(columns(line) - width) <= widthTolerance
            const fits = (line: string) => columns(line) <= width + widthTolerance
            // Require two similar full lines that both break mid-sentence before
            // joining anything. The final line can be shorter.
            if (width < 32 || width > 160 || !closeToWidth(parts[i + 2]) || !fits(parts[i + 4]) || !canJoin(parts[i], parts[i + 2]) || !canJoin(parts[i + 2], parts[i + 4])) {
                i += 2
                continue
            }
            do {
                parts[i + 1] = ''
                i += 2
            } while (i + 2 < end && closeToWidth(parts[i]) && fits(parts[i + 2]) && canJoin(parts[i], parts[i + 2]))
        }
    }

    function formatBlock(start: number, end: number) {
        // Protect a screenplay block as a unit, including an indented speech
        // or action on the lines after its label.
        for (let i = start; i < end; i += 2) if (structured.test(parts[i].trimStart())) return
        let paragraph = start
        for (let i = start + 2; i < end; i += 2) {
            if (/^\s/u.test(parts[i])) {
                formatParagraph(paragraph, i)
                paragraph = i
            }
        }
        formatParagraph(paragraph, end)
    }

    let start = 0
    let fence = ''
    for (let i = 0; i < parts.length; i += 2) {
        const line = parts[i]
        const trimmed = line.trim()
        const marker = /^(?:`{3,}|~{3,})/.exec(trimmed)?.[0]
        if (fence || marker) {
            formatBlock(start, i)
            if (!fence) fence = marker!
            else if (trimmed.startsWith(fence) && /^(`+|~+)$/.test(trimmed)) fence = ''
            start = i + 2
        } else if (!trimmed || heading.test(trimmed)) {
            formatBlock(start, i)
            start = i + 2
        }
    }
    formatBlock(start, parts.length)
    return parts.join('')
}
