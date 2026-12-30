import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [marker, setMarker] = useState(null) // position of the active-section line
  const toggleRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const link = listRef.current?.querySelector('[aria-current]')
      if (link?.offsetWidth) setMarker({ x: link.parentElement.offsetLeft, width: link.offsetWidth })
    }
    measure()
    // Link widths change when the web font arrives or the layout switches
    const observer = new ResizeObserver(measure)
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 768px)')
    const onWide = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-white' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" aria-label={`${profile.initials}. ${profile.name}, home`} className="py-2 text-lg font-bold tracking-tight">
          {profile.initials}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label="Main" className="relative hidden h-full md:block">
          <ul ref={listRef} className="flex h-full gap-7 lg:gap-9">
            {navLinks.map(({ id, label }) => (
              <li key={id} className="h-full">
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`nav-link relative flex h-full items-center text-sm font-medium transition-colors duration-200 ${
                    active === id ? 'text-ink' : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {marker && (
            <span
              aria-hidden="true"
              className="nav-marker absolute -bottom-px left-0 h-0.5 w-px origin-left bg-accent transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${marker.x}px) scaleX(${marker.width})` }}
            />
          )}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-3 grid h-12 w-12 place-items-center md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full border-y border-line bg-white md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <ul className="container-page divide-y divide-line">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[52px] items-center font-medium ${active === id ? 'text-accent' : 'text-ink'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
