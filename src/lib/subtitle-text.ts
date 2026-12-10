/** Old subtitle files can contain Markdown left over from screenplay input. */
export function cleanSubtitleText(value: string): string {
    return value
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map(line => line.replace(/\*{2,}|_{2,}|`{1,3}/g, '').trim())
        .filter(line => line && !/^[\s*_=~`#-]+$/.test(line))
        .join('\n')
        .trim()
}
