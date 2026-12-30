import { about } from '../data/portfolioData'
import Reveal from './Reveal'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About" tinted>
      <Reveal className="grid gap-x-8 gap-y-6 md:grid-cols-9">
        <p className="text-xl font-medium leading-8 tracking-tight md:col-span-4 md:text-2xl md:leading-9">{about.lead}</p>
        <div className="space-y-5 text-muted md:col-span-5">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
