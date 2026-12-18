import { ArrowDown, ArrowDownRight } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/Language'
import { Asterisk, Display } from './Display'
import { MediaSlot } from './MediaSlot'

function Wordmark() {
  return <h1 className="wordmark" id="brand-title">
    <span className="sr-only">{profile.name}</span>
    <span className="z" aria-hidden="true" />
    <span className="i" aria-hidden="true" />
    <span className="t" aria-hidden="true" />
    <span className="r" aria-hidden="true" />
    <span className="a" aria-hidden="true" />
  </h1>
}

// Flat, typographic ornament. Replaced as a unit when the hero media is set.
function Guilloche({ count = 64 }: { count?: number }) {
  return <span className="guilloche" aria-hidden="true">
    {Array.from({ length: count }, (_, n) =>
      <i key={n} style={{
        rotate: n * 360 / count + 'deg',
        transform: 'translateX(30%) rotate(' + (18 + n * 180 / count) + 'deg) scale(.29,.585)',
      }} />)}
  </span>
}

export function Hero() {
  const { t } = useLanguage()
  return <section id="home" className="hero" aria-labelledby="brand-title">
    <div className="wrap poster">
      <Wordmark />
      <div className="interlude">
        <div className="manifesto">
          <Asterisk />
          <p>{t.statement[0]}<br />{t.statement[1]}<br /><span>{t.statement[2]}</span></p>
        </div>
        <div className="foreword">
          <p>{t.intro}</p>
          <a className="primary" href="#projects">{t.view}<span><ArrowDownRight aria-hidden="true" /></span></a>
        </div>
        <div className={'art-layer' + (profile.showcase ? ' has-media' : '')}>
          <MediaSlot media={profile.showcase} eager><Guilloche /></MediaSlot>
        </div>
      </div>
      <p className="roles">
        <Display>{t.role[0]}</Display>{' '}
        <span className="slash" aria-hidden="true" />
        <Display>{t.role[1]}</Display>
      </p>
      <div className="colophon small-type">
        <a href="#about"><ArrowDown size={17} aria-hidden="true" />{t.scroll}</a>
        <span className="barcode" aria-hidden="true" />
        <a className="secondary" href="#contact">{t.reach}<ArrowDownRight size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
