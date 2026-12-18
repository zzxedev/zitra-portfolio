import { ArrowDownRight, Plus } from 'lucide-react'
import { Header, Footer } from './components/Navigation'
import { Hero } from './components/Hero'
import { MediaSlot } from './components/MediaSlot'
import { Projects } from './components/Projects'
import { Section } from './components/Section'
import { SocialLinks } from './components/SocialLinks'
import { Asterisk, Display } from './components/Display'
import { useLanguage } from './i18n/Language'
import { skillGroups, skills } from './data/skills'
import { experience } from './data/experience'
import { profile } from './data/profile'

function Timeline() {
  const { t, lang } = useLanguage()
  return <details id="experience">
    <summary className="small-type">{t.experience}<Plus size={18} aria-hidden="true" /></summary>
    {experience.length ? <ol className="timeline">
      {experience.map(item =>
        <li key={item.period.en + item.title.en}>
          <p className="small-type">{item.period[lang]} · {t.kinds[item.kind]}</p>
          <h3>{item.title[lang]}</h3>
          <p>{item.description[lang]}</p>
        </li>)}
    </ol> : <p>{t.emptyTimeline}</p>}
  </details>
}

function About() {
  const { t } = useLanguage()
  return <Section id="about">
    <div className="profile-label">
      <h2 id="about-title">{t.about}</h2>
      <MediaSlot media={profile.portrait} />
    </div>
    <div className="bio">
      <p className="lead">{t.bio[0]}</p>
      <div className="profile-notes">
        <a href="#skills" className="small-type">{t.skills}<ArrowDownRight aria-hidden="true" size={18} /></a>
        <div><p>{t.bio[1]}</p><Timeline /></div>
      </div>
    </div>
  </Section>
}

function Expertise() {
  const { t, lang } = useLanguage()
  return <Section id="skills">
    <div className="skills-title"><Asterisk /><h2 id="skills-title">{t.skills}</h2></div>
    <ol className="disciplines">
      {skillGroups.map((key, index) => <li key={key}>
        <span className="small-type" aria-hidden="true">0{index + 1}</span>
        <div>
          <h3>{t.groups[key]}</h3>
          {!!skills[key].length && <ul>
            {skills[key].map(item => <li key={item.en}>{item[lang]}</li>)}
          </ul>}
        </div>
      </li>)}
    </ol>
  </Section>
}

function Contact() {
  const { t } = useLanguage()
  return <Section id="contact">
    <p className="small-type"><Asterisk />{t.contact}</p>
    <h2 id="contact-title">
      <Display>{t.invitation[0]}</Display>{' '}
      <Display>{t.invitation[1]}</Display>
    </h2>
    <SocialLinks />
  </Section>
}

export function App() {
  return <>
    <Header />
    <main id="main">
      <Hero />
      <About />
      <Projects />
      <Expertise />
      <Contact />
    </main>
    <Footer />
  </>
}
