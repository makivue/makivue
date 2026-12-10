'use client'

import { useId, useMemo, useState, useSyncExternalStore, type TextareaHTMLAttributes } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { formatImportedReadingText } from '@/lib/imported-reading-layout'
import { pushToast } from './Toast'

type Props = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value'> & {
    value: string
    enabled: boolean
    /** Episode and field, never manuscript content. Omit for a transient upload preview. */
    preferenceKey?: string
}

function subscribeStorage(notify: () => void) {
    window.addEventListener('storage', notify)
    return () => window.removeEventListener('storage', notify)
}

/** Only the original text is editable. Viewing, restoring and switching layouts never call onChange. */
export default function ImportedReadingEditor({ enabled, preferenceKey, ...props }: Props) {
    return enabled ? (
        <ReadingEditor
            preferenceKey={preferenceKey}
            {...props}
        />
    ) : (
        <textarea {...props} />
    )
}

function ReadingEditor({ preferenceKey, value, onChange, readOnly, className, id, ...props }: Omit<Props, 'enabled'>) {
    const { t } = useI18n()
    const fieldId = useId()
    const storageKey = preferenceKey && `makivue:original-layout:${preferenceKey}`
    const originalByDefault = useSyncExternalStore(
        subscribeStorage,
        () => {
            try {
                return !!storageKey && window.localStorage.getItem(storageKey) === '1'
            } catch {
                return false
            }
        },
        () => false
    )
    const [choice, setChoice] = useState<'reading' | 'source' | 'original' | null>(null)
    const mode = choice ?? (originalByDefault ? 'original' : 'reading')
    const formatted = useMemo(() => formatImportedReadingText(value), [value])
    const hasLayout = formatted !== value
    const reading = hasLayout && mode === 'reading'

    function setDefaultLayout(original: boolean) {
        try {
            if (storageKey && original) window.localStorage.setItem(storageKey, '1')
            else if (storageKey) window.localStorage.removeItem(storageKey)
        } catch {
            // The choice still works for this visit if browser storage is unavailable.
        }
        setChoice(original ? 'original' : 'reading')
        pushToast('success', original ? t('已恢复原排版') : t('已整理段内断行（仅展示）'))
    }

    return (
        <>
            {hasLayout && (
                <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
                    <span>{reading ? t('已整理段内断行（仅展示）') : t('原文排版')}</span>
                    <button
                        type="button"
                        aria-controls={id ?? fieldId}
                        disabled={props.disabled}
                        className="min-h-7 text-sky-300 hover:underline focus-visible:underline"
                        onClick={() => (mode === 'original' ? setDefaultLayout(false) : setChoice(reading ? 'source' : 'reading'))}>
                        {reading ? (readOnly ? t('查看原文') : t('查看并编辑原文')) : t('阅读排版')}
                    </button>
                    {storageKey && mode !== 'original' && (
                        <button
                            type="button"
                            aria-controls={id ?? fieldId}
                            disabled={props.disabled}
                            className="min-h-7 hover:text-white hover:underline focus-visible:underline"
                            onClick={() => setDefaultLayout(true)}>
                            {t('恢复原排版')}
                        </button>
                    )}
                </div>
            )}
            <textarea
                {...props}
                id={id ?? fieldId}
                data-reading={reading || undefined}
                className={`${className ?? ''} data-reading:font-sans data-reading:leading-7`}
                value={reading ? formatted : value}
                readOnly={reading || readOnly}
                onChange={
                    reading || readOnly
                        ? undefined
                        : event => {
                              // A normal editor must not become a read-only preview mid-keystroke.
                              if (mode === 'reading') setChoice('source')
                              onChange?.(event)
                          }
                }
            />
        </>
    )
}
