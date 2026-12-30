import { ArrowUp } from 'lucide-react'
import { links, profile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          <span className="mr-3 text-base font-bold text-ink">
            {profile.initials}
            <span className="text-accent">.</span>
          </span>
          © {new Date().getFullYear()} {profile.name}. Designed and developed with care.
        </p>
        <div className="flex flex-wrap gap-x-7">
          <a href={links.github} target="_blank" rel="noreferrer" className="link !text-sm">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="link !text-sm">LinkedIn</a>
          <a href="#home" className="link group !text-sm">
            Back to top <ArrowUp size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
          </a>
        </div>
      </div>
    </footer>
  )
}
