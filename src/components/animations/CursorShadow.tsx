import { useEffect, useRef } from 'react'

export function CursorShadow() {
  const shadow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = shadow.current
    if (!node) return
    let timeout = 0

    const hide = () => {
      clearTimeout(timeout)
      node.classList.remove('visible')
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      node.classList.add('visible')
      clearTimeout(timeout)
      timeout = window.setTimeout(hide, 160)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return <div ref={shadow} className="cursor-shadow" aria-hidden="true" />
}
