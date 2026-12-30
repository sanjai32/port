import { education, experience } from '../data/portfolioData'
import BulletList from './BulletList'
import Reveal from './Reveal'
import Section from './Section'
import TagList from './TagList'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={job.company} className="border-line [&:not(:first-child)]:border-t [&:not(:first-child)]:pt-12">
            <Reveal className="grid gap-x-8 gap-y-5 md:grid-cols-9">
              <div className="text-sm leading-6 text-muted md:col-span-3">
                <p className="font-medium text-ink">{job.period}</p>
                {job.meta.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="md:col-span-6">
                <h3 className="text-xl font-semibold leading-7 tracking-tight">{job.role}</h3>
                <p className="mt-0.5 text-muted">{job.company}</p>
                {job.summary && <p className="mt-4">{job.summary}</p>}
                <BulletList items={job.points} className="mb-6 mt-4" />
                <TagList items={job.stack} label={`Technologies used at ${job.company}`} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-12 grid gap-x-8 gap-y-5 border-t border-line pt-12 md:grid-cols-9">
        <h3 className="text-sm font-medium leading-6 md:col-span-3">Education and certifications</h3>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-6">
          {education.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold leading-6">{item.title}</dt>
              <dd className="mt-1 text-[15px] leading-6 text-muted">
                {item.place}
                <span className="block">{item.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
