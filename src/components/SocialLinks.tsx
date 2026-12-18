import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/Language'

export function SocialLinks() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'copied' | 'manual' | null>(null)

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(null), 3000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(profile.discord)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return <ul className="socials" aria-label={t.networks}>
    {profile.email && <li><a href={'mailto:' + profile.email}>
      {profile.email} <ArrowUpRight size={20} aria-hidden="true" />
    </a></li>}
    {profile.github && <li><a href={'https://github.com/' + profile.github} target="_blank" rel="noopener noreferrer">
      <span className="small-type">GitHub</span> {profile.github} <ArrowUpRight size={20} aria-hidden="true" />
    </a></li>}
    {profile.discord && <li><div className="discord">
      <span className="small-type">Discord</span>
      <span className="select-all">{profile.discord}</span>
      <button type="button" aria-label={t.copyDiscord} title={t.copyDiscord} onClick={copyDiscord}>
        {status === 'copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="small-type feedback" role="status">{status && t[status]}</span>
    </div></li>}
  </ul>
}
