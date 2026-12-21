import { useEffect, useRef, useState } from 'react'
import { art } from '../content/portfolio'

const images = {
  exwhyz: { width: 900, height: 600 },
  bish: { width: 720, height: 759 },
  'league-of-legends': { width: 1280, height: 720 },
  catan: { width: 900, height: 506 },
  chess: { width: 720, height: 576 },
  'code-geass': { width: 720, height: 985 },
  suits: { width: 610, height: 666 },
  interstellar: { width: 720, height: 1080 },
  predestination: { width: 600, height: 900 },
}

export function GalleryImage({ name, alt = '' }: { name: keyof typeof images; alt?: string }) {
  const image = useRef<HTMLImageElement>(null)
  const [developed, setDeveloped] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    const node = image.current
    if (!node || developed) return
    let visible = false
    const reveal = () => {
      if (visible && node.complete) setDeveloped(true)
    }
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      reveal()
    })
    observer.observe(node)
    node.addEventListener('load', reveal)
    node.addEventListener('error', reveal)
    return () => {
      observer.disconnect()
      node.removeEventListener('load', reveal)
      node.removeEventListener('error', reveal)
    }
  }, [developed])
  const { width, height } = images[name]
  const src = art(name + '.webp')
  const srcSet = width > 610 ? art(name + '-420.webp') + ' 420w, ' + src + ' ' + width + 'w' : undefined
  const sizes =
    name === 'league-of-legends'
      ? '(max-width: 650px) 95vw, (max-width: 1240px) 46vw, 600px'
      : '(max-width: 650px) 95vw, (max-width: 1240px) 28vw, 360px'
  return (
    <div className={developed ? 'photo developed' : 'photo pending'}>
      <img
        ref={image}
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? 'auto, ' + sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
      <span className="registration" aria-hidden="true" />
    </div>
  )
}
