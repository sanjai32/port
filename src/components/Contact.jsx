import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { contact, links } from '../data/portfolioData'
import Reveal from './Reveal'

const readable = (url) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

const rows = [
  { label: 'Email', value: links.email, href: `mailto:${links.email}`, icon: Mail },
  { label: 'LinkedIn', value: readable(links.linkedin), href: links.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: readable(links.github), href: links.github, icon: Github, external: true },
  { label: 'Resume', value: 'View PDF', href: links.resume, icon: FileText, external: true },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-clip border-t border-line">
      <div aria-hidden="true" className="glow-soft pointer-events-none absolute -top-40 right-0 h-[40rem] w-[60rem] max-w-full" />
      <Reveal className="container-page relative grid gap-x-8 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="text-4xl font-bold leading-tight tracking-[-0.02em] md:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-muted">{contact.text}</p>
        </div>
        <ul className="border-b border-line lg:col-span-7">
          {rows.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label} className="border-t border-line">
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
                className="group flex min-h-[72px] items-center gap-4 py-3 transition-colors duration-200 hover:text-accent"
              >
                <Icon size={20} aria-hidden="true" className="shrink-0 text-muted transition duration-200 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transform-none" />
                <span className="min-w-0 flex-1 sm:flex sm:items-baseline">
                  <span className="block w-28 text-sm leading-6 text-muted">{label}</span>
                  <span className="block break-words font-medium leading-6">{value}</span>
                </span>
                {external && <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transform-none" />}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
