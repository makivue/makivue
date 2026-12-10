'use client'

import { useState } from 'react'
import { ArrowUpRight, Camera, Check, ChevronDown, ImageIcon, Sparkles } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { getCreatorInspirations, type CreatorInspiration } from '@/lib/creator-inspiration'
import { getStylePreviewSrc } from '@/lib/style-preview'
import DramaSettingsDialog from './drama/DramaSettingsDialog'
import styles from './CreatorInspiration.module.css'

function TemplateArtwork({ template }: { template: CreatorInspiration }) {
    const kind = template.id.split('-')[1]
    if (['product', 'poster', 'interior', 'food'].includes(kind)) {
        return (
            <div
                className={`${styles.illustration} ${styles[kind]}`}
                data-i18n-skip
                translate="no"
                aria-hidden="true">
                <span className={styles.shapeOne} />
                <span className={styles.shapeTwo} />
                <span className={styles.shapeThree} />
                {kind === 'poster' && (
                    <span className={styles.posterType}>
                        NIGHT
                        <br />
                        MARKET<span>2026</span>
                    </span>
                )}
            </div>
        )
    }
    // Published previews illustrate art direction, not generated template results.
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={getStylePreviewSrc(template.styleKey, 384)}
            alt=""
            loading="lazy"
        />
    )
}

export function CreatorInspirationPanel({
    mode,
    compact = false,
    disabled,
    onApply
}: {
    mode: 'image' | 'video'
    compact?: boolean
    disabled: boolean
    onApply: (template: CreatorInspiration, settings: boolean) => void
}) {
    const { t } = useI18n()
    const [selected, setSelected] = useState<CreatorInspiration | null>(null)
    return (
        <section
            className={`${styles.inspiration} ${compact ? styles.compact : ''}`}
            aria-labelledby="creator-inspiration-title">
            <div className={styles.sectionHeading}>
                <div>
                    {!compact && (
                        <span className={styles.eyebrow}>
                            <Sparkles size={13} />
                            {t('创作，从灵感开始')}
                        </span>
                    )}
                    <h2 id="creator-inspiration-title">{t('场景灵感')}</h2>
                </div>
                {compact ? <span className={styles.count}>{t('风格示意')}</span> : <span className={styles.count}>01 — 06</span>}
            </div>
            {!compact && <p className={styles.description}>{t('选择模板，查看提示词后再套用；所有内容都可以继续编辑。')}</p>}
            <div className={styles.cards}>
                {getCreatorInspirations(mode).map((template, index) => (
                    <button
                        key={template.id}
                        type="button"
                        className={styles.card}
                        disabled={disabled}
                        onClick={() => setSelected(template)}
                        aria-label={`${t('查看模板')} · ${t(template.title)}`}>
                        <div className={styles.art}>
                            <TemplateArtwork template={template} />
                            {!compact && (
                                <>
                                    <span className={styles.cardNumber}>0{index + 1}</span>
                                    <span className={styles.ratio}>
                                        {template.ratio}
                                        {template.duration ? ` · ${template.duration}s` : ''}
                                    </span>
                                    <span className={styles.cardAction}>
                                        <ArrowUpRight size={16} />
                                    </span>
                                </>
                            )}
                        </div>
                        <div className={styles.cardCopy}>
                            <strong>{t(template.title)}</strong>
                            {!compact && <span>{t(template.description)}</span>}
                        </div>
                    </button>
                ))}
            </div>
            {!compact && (
                <p className={styles.footnote}>
                    <ImageIcon size={13} />
                    {t('风格示意')}
                </p>
            )}
            {selected && (
                <DramaSettingsDialog
                    id="creator-template-dialog"
                    title={selected.title}
                    onClose={() => setSelected(null)}
                    className="studio-theme studio-create">
                    <div className={styles.templatePreview}>
                        <p>{t(selected.description)}</p>
                        <span className={styles.previewSettings}>
                            {selected.ratio}
                            {selected.duration ? ` · ${t('{seconds} 秒', { seconds: selected.duration })}` : ''}
                        </span>
                        <pre
                            data-i18n-skip
                            translate="no">
                            {selected.prompt}
                        </pre>
                        <p>{t('模板只设置提示词、比例和时长，沿用当前模型。')}</p>
                        <div className={styles.previewActions}>
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                    onApply(selected, false)
                                    setSelected(null)
                                }}>
                                {t('只填提示词')}
                            </button>
                            <button
                                type="button"
                                disabled={disabled}
                                className={styles.primary}
                                onClick={() => {
                                    onApply(selected, true)
                                    setSelected(null)
                                }}>
                                <Check size={15} />
                                {t('套用提示词与设置')}
                            </button>
                        </div>
                    </div>
                </DramaSettingsDialog>
            )}
        </section>
    )
}

const CAMERA_TOOLS = [
    { label: '缓慢推进', instruction: 'Camera: a slow, smooth dolly push-in toward the subject; one continuous shot.' },
    { label: '环绕镜头', instruction: 'Camera: a slow, controlled orbit around the subject, maintaining a consistent distance; one continuous shot.' },
    { label: '跟随主体', instruction: 'Camera: smooth tracking following the subject at eye level; one continuous shot.' },
    { label: '固定镜头', instruction: 'Camera: locked-off tripod shot, stable framing, no camera movement.' }
]
const STYLE_TOOLS = [
    { label: '电影光线', instruction: 'Lighting: cinematic side lighting, soft shadows and a restrained color palette.' },
    { label: '自然光', instruction: 'Lighting: soft natural daylight with realistic colors and gentle contrast.' },
    { label: '微距细节', instruction: 'Composition: macro close-up, shallow depth of field, detailed material textures.' },
    { label: '柔和色调', instruction: 'Color: soft pastel tones, harmonious muted colors and delicate highlights.' }
]

export function CreatorPromptTools({
    mode,
    prompt,
    disabled,
    onAppend
}: {
    mode: 'image' | 'video'
    prompt: string
    disabled: boolean
    onAppend: (instruction: string, exclusiveInstructions?: readonly string[]) => void
}) {
    const { t } = useI18n()
    return (
        <details className={styles.tools}>
            <summary>
                <Camera size={15} />
                <span>{t('镜头与风格')}</span>
                <ChevronDown size={14} />
            </summary>
            <p>{t(mode === 'video' ? '运镜为单选，切换时替换已有运镜；风格可叠加，提示词可继续编辑。' : '点击追加到提示词，可继续自由编辑。')}</p>
            <div className={styles.toolChips}>
                {[...(mode === 'video' ? CAMERA_TOOLS : []), ...STYLE_TOOLS].map(tool => (
                    <button
                        type="button"
                        key={tool.label}
                        disabled={disabled || !prompt.trim()}
                        aria-pressed={prompt.includes(tool.instruction)}
                        onClick={() => onAppend(tool.instruction, CAMERA_TOOLS.includes(tool) ? CAMERA_TOOLS.map(camera => camera.instruction) : undefined)}>
                        {prompt.includes(tool.instruction) && <Check size={12} />}
                        {t(tool.label)}
                    </button>
                ))}
            </div>
        </details>
    )
}
