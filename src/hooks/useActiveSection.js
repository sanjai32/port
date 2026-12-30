import { useEffect, useState } from 'react'

/**
 * Id of the last section whose top has passed the upper third of the viewport.
 * At the very bottom of the page the last section wins, however short it is.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const line = window.innerHeight / 3
      const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line)
      setActive(atBottom ? ids[ids.length - 1] : (passed[passed.length - 1] ?? ids[0]))
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
