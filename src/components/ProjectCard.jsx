import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectPreview from './ProjectPreview'
import TagList from './TagList'

const arrow = 'transition-transform duration-200 motion-reduce:transform-none'

/** Case-study preview. */
export default function ProjectCard({ project, onOpen }) {
  const { title, status, summary, stack, repo, demo } = project

  return (
    <article
      className="group/card flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_28px_-16px_rgb(23_23_23/0.22)] motion-reduce:transform-none"
    >
      <div className="overflow-hidden border-b border-line">
        <div className="transition-transform duration-300 ease-out group-hover/card:scale-[1.02] motion-reduce:transform-none">
          <ProjectPreview project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="label !text-accent">{status}</p>
        <h3 className="mt-2 text-xl font-semibold leading-7 tracking-tight md:text-2xl md:leading-8">{title}</h3>
        <p className="mb-6 mt-3 text-[15px] leading-6 text-muted">{summary}</p>
        <TagList items={stack.slice(0, 5)} label={`${title} technologies`} />

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-line pt-3">
            <button type="button" onClick={onOpen} className="link group !text-accent hover:!text-accent-dark">
              View case study<span className="sr-only">: {title}</span>
              <ArrowRight size={17} aria-hidden="true" className={`${arrow} group-hover:translate-x-1`} />
            </button>
            <div className="flex items-center gap-5">
              {repo ? (
                <a href={repo} target="_blank" rel="noreferrer" className="link group/ext" aria-label={`GitHub: ${title} source code`}>
                  GitHub <ArrowUpRight size={16} aria-hidden="true" className={`${arrow} group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5`} />
                </a>
              ) : (
                <p className="text-[13px] leading-5 text-muted">Private source code</p>
              )}
              {demo && (
                <a href={demo} target="_blank" rel="noreferrer" className="link group/ext" aria-label={`Live demo: ${title}`}>
                  Live demo <ArrowUpRight size={16} aria-hidden="true" className={`${arrow} group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5`} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
