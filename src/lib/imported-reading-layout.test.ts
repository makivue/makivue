import { describe, expect, it } from 'vitest'
import { formatImportedReadingText } from './imported-reading-layout'

const wrapped = ['那天我第一次走进学校的新剧场，门口站着我的', '朋友，她拿着一本刚借来的书，正在等排练结束', '之后和我一起回家。']

describe('imported prose reading layout', () => {
    it('reflows fixed columns but preserves headings, attribution, paragraph indentation and original separators elsewhere', () => {
        const second = ['　　到了第二天，我又在学校对面的旧书店碰见', '了她。她正坐在靠窗的位置等店主找出上星期', '留下的那本笔记。']
        const header = '《回家的路》\r\n作者：小雨\r\n\r\n第1集 放学之后\r\n'
        const actual = formatImportedReadingText(header + wrapped.join('\r\n') + '\r\n\r\n' + second.join('\r\n'))
        expect(actual).toBe(header + wrapped.join('') + '\r\n\r\n' + second.join(''))
        expect(formatImportedReadingText(actual)).toBe(actual)
    })

    it('does not cross a new indented paragraph or a sentence boundary even at the inferred column width', () => {
        const source = [...wrapped.slice(0, 2), '坐了一会儿，我们在天黑以前终于赶回了家。', wrapped[0], `　　${wrapped[0]}`, ...wrapped.slice(1)].join('\n')
        expect(formatImportedReadingText(source)).toBe(wrapped.slice(0, 2).join('') + '坐了一会儿，我们在天黑以前终于赶回了家。\n' + wrapped[0] + '\n　　' + wrapped.join(''))
    })

    it('leaves screen directions and multiline dialogue alone without disabling reflow in a separate prose paragraph', () => {
        const script = ['1-1 日 内 剧场', '【场景：剧场】', '（动作：翻开剧本）', '小雨：我记得那天的事。', `　　${wrapped[0]}`, ...wrapped.slice(1), '旁白：后来，他们又回到了这里。'].join('\n')
        expect(formatImportedReadingText(`${script}\n\n${wrapped.join('\n')}`)).toBe(`${script}\n\n${wrapped.join('')}`)
    })

    it('preserves verse, two-line or irregular prose, Markdown hard breaks, fenced text and ambiguous Latin word splits', () => {
        const cases = [
            '桥头风起\n有人等雨。\n有人等你。',
            wrapped.slice(0, 2).join('\r\n'),
            [wrapped[0], '没有人回答，', wrapped[1]].join('\n'),
            [wrapped[0] + '  ', ...wrapped.slice(1)].join('\n'),
            '```text\n\n' + wrapped.join('\n') + '\n\n```',
            [wrapped[0] + 'A', 'I' + wrapped[1], wrapped[2]].join('\n'),
            ['第一幕', '小雨：别走。', '阿青：我在这里。'].join('\n')
        ]
        for (const source of cases) expect(formatImportedReadingText(source), source).toBe(source)
    })
})
