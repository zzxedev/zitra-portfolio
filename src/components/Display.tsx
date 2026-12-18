import { useLayoutEffect, useRef } from 'react'

// Fit live type to the print grid, including when a translation or device font changes.
export function Display({ children }: { children: string }) {
  const frame = useRef<HTMLSpanElement>(null)
  const type = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const box = frame.current!
    const label = type.current!
    function fit() {
      const x = box.clientWidth / Math.max(label.offsetWidth, 1)
      const y = box.clientHeight / Math.max(label.offsetHeight, 1)
      label.style.transform = 'scale(' + x + ',' + y + ')'
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(label)
    return () => observer.disconnect()
  }, [children])

  return <span className="display-frame" ref={frame}><span ref={type}>{children}</span></span>
}

export function Asterisk() {
  return <span className="asterisk" aria-hidden="true"><i /><i /><i /><i /></span>
}
