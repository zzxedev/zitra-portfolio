import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Menu, X } from 'lucide-react'
import { profile } from '../data/profile'
import { sections, type Section } from '../i18n/copy'
import { useLanguage } from '../i18n/Language'


function Brand() {
  const { t } = useLanguage()
  return <a className="brand inline-flex items-baseline" href="#home" aria-label={profile.name + ' Portfolio · ' + t.nav.home}>
    {profile.name} <span>Portfolio</span>
  </a>
}

function useSection() {
  const [active, setActive] = useState<Section>('home')
  useEffect(() => {
    const nodes = sections.map(id => document.getElementById(id)!)
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = nodes.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .3 + 40).pop()
      setActive(bottom ? 'contact' : (current?.id as Section) || 'home')
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}

export function Header() {
  const { t, lang, change } = useLanguage()
  const active = useSection()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const wide = matchMedia('(min-width: 960px)')
    const close = () => setOpen(false)
    function outside(e: Event) { if (!bar.current?.contains(e.target as Node)) close() }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { close(); toggle.current?.focus() }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('focusin', outside)
    document.addEventListener('pointerdown', outside)
    wide.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('pointerdown', outside)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return <header ref={bar} className="header">
    <a className="skip" href="#main">{t.skip}</a>
    <div className="wrap header-inner small-type" onClick={e => {
      if ((e.target as Element).closest('a')) setOpen(false)
    }}>
      <Brand />
      <div className="flex items-center controls">
        <div className="languages flex" role="group" aria-label={t.language}>
          {(['en','fr'] as const).map(code =>
            <button key={code} type="button" lang={code} aria-pressed={lang === code}
              aria-label={code === 'en' ? 'EN · English' : 'FR · Français'}
              onClick={() => change(code)}>{code.toUpperCase()}</button>)}
        </div>
        <button ref={toggle} className="hamburger" aria-controls="nav" aria-expanded={open}
          onClick={() => setOpen(!open)} aria-label={open ? t.closeMenu : t.openMenu}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="nav" className={open ? 'menu open' : 'menu'} aria-label={t.mainNav}>
        {sections.map(id => <a key={id} href={'#' + id}
          aria-current={active === id ? 'location' : undefined}>{t.nav[id]}</a>)}
      </nav>
    </div>
  </header>
}

export function Footer() {
  const { t } = useLanguage()
  return <footer>
    <div className="wrap small-type">
      <Brand />
      <small>© {new Date().getFullYear()} {profile.name} Portfolio. {t.rights}</small>
      <a className="top" href="#home">{t.back}<ArrowUp size={17} aria-hidden="true" /></a>
    </div>
  </footer>
}
