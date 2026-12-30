import { learning } from '../data/portfolioData'
import Reveal from './Reveal'
import Section from './Section'

export default function Learning() {
  return (
    <Section id="learning" title="Currently developing" intro="Areas I am studying alongside my project work." tinted>
      <Reveal>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {learning.map(({ title, text }) => (
            <li key={title}>
              <h3 className="font-semibold leading-6">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
