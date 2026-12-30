import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { links, profile } from '../data/portfolioData'
import HeroBackground from './HeroBackground'

const icon = 'transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none'

export default function Hero() {
  return (
    // Runs underneath the sticky header, which is see-through at the top of the page
    <section id="home" aria-labelledby="hero-title" className="relative isolate -mt-16 overflow-clip pt-16">
      <HeroBackground />
      <div className="container-page pb-12 pt-14 md:pt-24">
        <p className="rise text-[13px] font-semibold uppercase leading-5 tracking-[0.06em] text-accent">{profile.label}</p>
        <h1
          id="hero-title"
          style={{ '--i': 1 }}
          className="rise mt-6 max-w-[19ch] text-[40px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[76px] lg:leading-[1.04]"
        >
          {profile.headline}
        </h1>

        <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p style={{ '--i': 2 }} className="rise max-w-xl text-lg leading-8 text-slate-600">
              <span className="font-medium text-ink">I’m {profile.name}.</span> {profile.intro}
            </p>
            <div style={{ '--i': 3 }} className="rise mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn btn-primary group">
                View Projects
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>
            </div>
            <div style={{ '--i': 4 }} className="rise mt-5 flex gap-7">
              <a href={links.github} target="_blank" rel="noreferrer" className="link group">
                <Github size={18} aria-hidden="true" className={icon} /> GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="link group">
                <Linkedin size={18} aria-hidden="true" className={icon} /> LinkedIn
              </a>
            </div>
          </div>

          <dl style={{ '--i': 4 }} className="rise grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-6">
            {profile.facts.map(({ label, value, detail }) => (
              <div key={label} className="border-t border-slate-300/70 py-5">
                <dt className="label !text-slate-600">{label}</dt>
                <dd className="mt-1 font-medium leading-6">
                  {value}
                  {detail && <span className="mt-0.5 block text-sm font-normal text-slate-600">{detail}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href="#about"
          style={{ '--i': 6 }}
          className="rise label mt-10 hidden min-h-11 items-center gap-3 !text-slate-600 transition-colors duration-200 hover:!text-accent md:inline-flex"
        >
          <span aria-hidden="true" className="scroll-line relative h-9 w-px overflow-hidden bg-slate-300" />
          Scroll<span className="sr-only"> to About</span>
        </a>
      </div>
    </section>
  )
}
