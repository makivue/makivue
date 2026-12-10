'use client'

import { useState } from 'react'
import { isLocale, locales, localeDisplayName } from '@/i18n/config'
import { useI18n } from '@/i18n/I18nProvider'
import { clientFetch, readApiJson } from '@/lib/client-fetch'
import CustomSelect from './CustomSelect'
import { pushToast } from './Toast'

export default function ProjectLanguageSettings({ projectId, current, onSaved }: { projectId: string; current: string | null; onSaved: (value: { contentLanguage: string; novelSetup: string }) => void }) {
    const { t, locale } = useI18n()
    const [saving, setSaving] = useState(false)
    async function save(contentLanguage: string) {
        if (!isLocale(contentLanguage) || contentLanguage === current || saving) return
        setSaving(true)
        try {
            const res = await clientFetch(`/api/projects/${projectId}/language`, { method: 'PATCH', body: JSON.stringify({ contentLanguage }) })
            const json = await readApiJson(res)
            if (!res.ok || !json.success || json.data?.id !== projectId) throw new Error(json.error || t('保存失败，请稍后重试'))
            onSaved({ contentLanguage: json.data.contentLanguage, novelSetup: json.data.novelSetup })
            pushToast('success', t('✓ 已保存'))
        } catch (error) {
            pushToast('error', error instanceof Error ? error.message : t('保存失败，请稍后重试'))
        } finally {
            setSaving(false)
        }
    }
    return (
        <details className="mx-2 my-1 rounded-lg border border-gray-800 p-2 text-xs">
            <summary>{t('项目语言')}</summary>
            <CustomSelect value={current ?? ''} disabled={saving} ariaLabel={t('创作内容语言')} onChange={save}
                options={locales.map(value => ({ value, label: localeDisplayName(locale, value) }))} />
            <p>{t('只修改语言设定，不翻译已有内容。')}</p>
        </details>
    )
}
