import type { ReactNode } from 'react'
import { Download } from 'lucide-react'
import { useLanguage } from '../i18n/Language'
import type { Media } from '../types'

type Props = { media?: Media; children?: ReactNode; eager?: boolean; preview?: boolean }

export function MediaSlot({ media, children, eager = false, preview = false }: Props) {
  const { lang } = useLanguage()
  if (!media) return children ?? null
  switch (media.kind) {
    case 'image':
      return <img src={(preview && media.preview) || media.src} alt={media.alt[lang]} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    case 'video':
      return <video key={media.src} src={media.src} aria-label={media.title[lang]} controls
        playsInline preload="none" poster={media.poster}>
        {media.captions && <track kind="captions" key={lang} srcLang={lang} src={media.captions[lang]} default />}
      </video>
    case 'model':
      return <ModelSlot model={media} />
  }
}

// A future lazy-loaded 3D viewer can replace this fallback without changing the gallery.
function ModelSlot({ model }: { model: Extract<Media, { kind: 'model' }> }) {
  const { t, lang } = useLanguage()
  return <div className="model-slot">
    <MediaSlot media={model.poster} />
    <a href={model.src} download>
      <Download size={18} /> {t.download} · {model.title[lang]}
    </a>
  </div>
}
