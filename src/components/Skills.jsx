import { skills } from '../data/portfolioData'
import Reveal from './Reveal'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Technologies I have used in the work above.">
      <dl className="border-b border-line">
          {skills.map(({ group, items }) => (
            <Reveal key={group} className="grid gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-9">
              <dt className="font-semibold leading-7 md:col-span-3">{group}</dt>
              <dd className="md:col-span-6">
                <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] leading-7 text-slate-600">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
      </dl>
    </Section>
  )
}
