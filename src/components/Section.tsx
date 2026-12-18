import { useEffect, useRef, type ReactNode } from 'react'

type SectionId = 'about' | 'projects' | 'skills' | 'contact'

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current!
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      node.classList.add('revealed')
      observer.disconnect()
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <section ref={ref} id={id} className="section" aria-labelledby={id + '-title'}>
    <div className="wrap">{children}</div>
  </section>
}
