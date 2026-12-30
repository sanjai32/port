import { useEffect, useRef } from 'react'

const CAN_FOLLOW = '(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)'

/** Faint grid, a slow blue glow and, with a mouse on desktop, a soft light that follows it. */
export default function HeroBackground() {
  const rootRef = useRef(null)
  const lightRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia(CAN_FOLLOW).matches) return
    const hero = rootRef.current.parentElement
    const light = lightRef.current
    let frame = 0

    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = hero.getBoundingClientRect()
        light.style.transform = `translate3d(${e.clientX - box.left}px, ${e.clientY - box.top}px, 0) translate(-50%, -50%)`
        light.style.opacity = '1'
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      light.style.opacity = '0'
    }
    hero.addEventListener('pointermove', onMove, { passive: true })
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="bg-lines absolute inset-0" />
      <div className="glow absolute -right-[10%] -top-[30%] h-[44rem] w-[64rem] max-w-[130%]" />
      <div ref={lightRef} className="glow-pointer absolute left-0 top-0 h-[36rem] w-[36rem] opacity-0 transition-opacity duration-300" />
    </div>
  )
}
