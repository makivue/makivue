'use client'

import { useState } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import CustomSelect from '@/components/CustomSelect'
import { animeCharacterCard, animeCharacterCardFilename } from '@/lib/anime-character-card'
import { downloadAnimeImage, renderAnimeCharacterCard, renderAnimeComicPage, renderAnimeReaction, renderAnimeSingleImage } from '@/lib/anime-image-export'

const outputs = ['单张图片', '四格漫画', '条漫', '表情切片', '角色卡图片', '角色卡 JSON'] as const

export default function AnimeLocalExports({ title, appearance }: { title: string; appearance: string }) {
    const { t, locale } = useI18n()
    const [mode, setMode] = useState<string>(outputs[0])
    const [name, setName] = useState('')
    const [files, setFiles] = useState<File[]>([])
    const [captions, setCaptions] = useState<string[]>([])
    const [cell, setCell] = useState('0')
    const [columns, setColumns] = useState('3')
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState('')
    const comic = mode === '四格漫画' || mode === '条漫'
    const card = mode === '角色卡图片' || mode === '角色卡 JSON'
    const json = mode === '角色卡 JSON'
    async function exportFile() {
        setError('')
        setBusy(true)
        try {
            const character = { name: name.trim(), appearance, personality: '', motivation: '', voice: '', lockedDetails: '' }
            if (json) {
                const blob = new Blob([JSON.stringify(animeCharacterCard(character), null, 2)], { type: 'application/json' })
                downloadAnimeImage(blob, animeCharacterCardFilename(name))
                return
            }
            const shots = files.map((_, index) => ({ id: String(index), title: '', dialogue: captions[index] ?? '' }))
            const image = comic ? await renderAnimeComicPage({ title, credit: '', shots, images: Object.fromEntries(files.map((file, index) => [String(index), file])), layout: mode === '条漫' ? 'vertical' : 'grid', page: 0, pageCount: 1 })
                : mode === '表情切片' ? await renderAnimeReaction(files[0], columns === '2' ? 2 : 3, Number(cell), 0)
                : card ? await renderAnimeCharacterCard(character, files[0], '', locale === 'zh') : await renderAnimeSingleImage(files[0])
            downloadAnimeImage(image, 'anime-export.png')
        } catch (err) {
            setError(err instanceof Error ? err.message : '导出失败')
        } finally {
            setBusy(false)
        }
    }
    return (
        <details className="my-6 rounded-xl border border-gray-700 p-4">
            <summary>{t('本地图片导出')}</summary>
            <fieldset disabled={busy} className="mt-4 grid gap-3">
                <CustomSelect ariaLabel={t('导出格式')} value={mode} onChange={value => { setMode(value); setFiles([]); setCaptions([]); setError('') }} options={outputs.map(value => ({ value, label: t(value) }))} />
                {card && <label>{t('角色名称')} <input maxLength={100} value={name} onChange={event => setName(event.target.value)} /></label>}
                {!json && <input key={mode} aria-label={t('选择本机图片')} type="file" multiple={comic} accept="image/png,image/jpeg,image/webp" onChange={event => {
                    const next = Array.from(event.target.files ?? [])
                    const invalid = next.length > 4 || next.some(file => file.size > 20 * 1024 * 1024)
                    setError(invalid ? '最多选择 4 张图片，每张不超过 20MB' : '')
                    setFiles(invalid ? [] : next)
                    setCaptions([])
                }} />}
                {comic && files.map((file, index) => <label key={index}>{file.name} <input aria-label={t('对白')} maxLength={500} value={captions[index] ?? ''} onChange={event => { const next = [...captions]; next[index] = event.target.value; setCaptions(next) }} /></label>)}
                {mode === '表情切片' && <>
                    <CustomSelect ariaLabel={t('布局')} value={columns} onChange={setColumns} options={[{ value: '2', label: '2 × 3' }, { value: '3', label: '3 × 2' }]} />
                    <CustomSelect ariaLabel={t('选择切片')} value={cell} onChange={setCell} options={Array.from({ length: 6 }, (_, i) => ({ value: String(i), label: String(i + 1) }))} />
                </>}
                <button type="button" disabled={busy || (!json && !files.length) || (card && !name.trim())} onClick={() => void exportFile()}>{t('导出')}</button>
                {error && <p role="alert">{t(error)}</p>}
            </fieldset>
        </details>
    )
}
