import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/Language'
import { categories, type Category, type Project } from '../types'
import { MediaSlot } from './MediaSlot'
import { Display } from './Display'
import { Section } from './Section'

const available = categories.filter(category => projects.some(p => p.category === category))
const twoDigits = (n: number) => String(n).padStart(2, '0')
const number = (project: Project) => twoDigits(projects.indexOf(project) + 1)

function Cover({ project, preview = false }: { project: Project; preview?: boolean }) {
  const { t } = useLanguage()
  return <span className="cover" data-design={projects.indexOf(project) % 4}>
    <MediaSlot media={project.cover} preview={preview} eager={!preview}>
      <span className="proof" aria-hidden="true">
        <span>{number(project)}</span>
      </span>
    </MediaSlot>
    {project.demo && <span className="demo small-type">{t.demo}</span>}
  </span>
}

function Details({ items, start, onDismiss }: {
  items: Project[]; start: Project; onDismiss: () => void
}) {
  const { lang, t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(() => items.indexOf(start))
  const project = items[index]
  const step = (direction: number) => setIndex(i => (i + direction + items.length) % items.length)

  useLayoutEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  useLayoutEffect(() => {
    if (dialog.current) dialog.current.scrollTop = 0
  }, [index])

  return <dialog ref={dialog} aria-labelledby="project-title" onCancel={onDismiss}
    onKeyDown={e => {
      if (e.target instanceof HTMLVideoElement || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }}
    onClick={e => { if (e.target === e.currentTarget) onDismiss() }}>
    <article>
      <div className="viewer-bar small-type">
        <span>{twoDigits(index + 1)} / {twoDigits(items.length)}</span>
        {items.length > 1 && <>
          <button aria-label={t.previous} onClick={() => step(-1)}><ArrowLeft size={20} /></button>
          <button aria-label={t.next} onClick={() => step(1)}><ArrowRight size={20} /></button>
        </>}
        <button className="close" aria-label={t.close} onClick={onDismiss}><X size={24} /></button>
      </div>
      <div className="detail-layout" key={project.id}>
        {(project.cover || !project.gallery?.length) && <Cover project={project} />}
        <div className="detail-text" aria-live="polite">
          <p className="small-type">{t.categories[project.category]}</p>
          <h3 id="project-title">{project.title[lang]}</h3>
          <p>{project.description[lang]}</p>
          {!!project.tools.length && <ul className="tools">
            {project.tools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>}
          {project.link && <a className="external" href={project.link} target="_blank" rel="noopener noreferrer">
            {t.external} <ArrowUpRight size={17} />
          </a>}
        </div>
      </div>
      {project.gallery?.map(media => <MediaSlot key={media.src} media={media} />)}
    </article>
  </dialog>
}

export function Projects() {
  const { t, lang } = useLanguage()
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [selected, select] = useState<Project | null>(null)
  const visible = projects.filter(project => filter === 'all' || project.category === filter)
  return <Section id="projects">
    <h2 id="projects-title"><Display>{t.projects}</Display></h2>
    {available.length > 1
      ? <div className="filters small-type" role="group" aria-label={t.filter}>
          {(['all', ...available] as const).map(item =>
            <button key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>
              {item === 'all' ? t.all : t.categories[item]}
            </button>)}
        </div>
      : <div className="collection small-type">
          <span>{available.length > 0 && t.categories[available[0]]}</span>
          <span>({twoDigits(visible.length)})</span>
        </div>}
    <div className={visible.length === 3 ? 'gallery triptych' : 'gallery'} aria-live="polite">
      {!visible.length && <p>{t.noResults}</p>}
      {visible.map(project => <button key={project.id} className="project"
        aria-haspopup="dialog" onClick={() => select(project)}>
        <Cover project={project} preview />
        <span className="project-caption">
          <span className="index small-type">({number(project)})</span>
          <span>
            <strong>{project.title[lang]}</strong>
            {available.length > 1 && <span className="small-type">{t.categories[project.category]}</span>}
          </span>
          <ArrowUpRight aria-hidden="true" />
        </span>
      </button>)}
    </div>
    {selected && <Details items={visible} start={selected} onDismiss={() => select(null)} />}
  </Section>
}
