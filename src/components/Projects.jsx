import { useState } from 'react'
import { moreProjects, projects } from '../data/portfolioData'
import CaseStudyDialog from './CaseStudyDialog'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Applications I have built, the problems they address, and how they work."
      stacked
      tinted
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project, i) => (
          <li key={project.id}>
            <Reveal className="h-full" delay={(i % 2) * 0.1}>
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <h3 className="text-xl font-semibold tracking-tight">Other work</h3>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {moreProjects.map((p) => (
            <li key={p.title} className="border-t border-line py-6">
              <h4 className="font-semibold leading-6">{p.title}</h4>
              <p className="mt-2 max-w-prose text-[15px] leading-6 text-muted">{p.text}</p>
              <p className="mt-3 text-[13px] leading-5">{p.stack}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      {selected && <CaseStudyDialog project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
