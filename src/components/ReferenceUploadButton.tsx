'use client'

import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { clientFetch, readApiJson } from '@/lib/client-fetch'
import { pushToast } from './Toast'

export default function ReferenceUploadButton({ kind, target, onSaved }: { kind: 'characters' | 'scenes'; target: { id: string; name: string; operationVersion: number }; onSaved: () => Promise<unknown> }) {
    const { t } = useI18n()
    const input = useRef<HTMLInputElement>(null)
    const [busy, setBusy] = useState(false)
    async function upload(file: File) {
        if (file.size > 10 * 1024 * 1024) return pushToast('error', t('参考图不能超过 10MB'))
        setBusy(true)
        try {
            const res = await clientFetch(`/api/${kind}/${target.id}/reference/upload`, { method: 'POST', headers: { 'Content-Type': file.type, 'x-reference-version': String(target.operationVersion) }, body: file })
            const json = await readApiJson(res)
            if (!res.ok || !json.success) throw new Error(json.error || t('上传失败'))
            await onSaved()
            pushToast('success', t('参考图已更新'))
        } catch (error) {
            pushToast('error', error instanceof Error ? error.message : t('上传失败'))
        } finally {
            setBusy(false)
        }
    }
    return <>
        <button type="button" disabled={busy} title={t('上传参考图')} aria-label={`${t('上传参考图')} · ${target.name}`} onClick={() => input.current?.click()}><Upload size={16} /></button>
        <input ref={input} type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={event => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ''
            if (file) void upload(file)
        }} />
    </>
}
