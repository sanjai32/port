import { useEffect, useRef } from 'react'
import { ArrowDown, X } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import BulletList from './BulletList'
import ProjectShots from './ProjectShots'

const columns = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }

function Block({ title, children }) {
  return (
    <section className="border-t border-line pt-8">
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function DetailGrid({ items }) {
  return (
    <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ title, text }) => (
        <div key={title}>
          <dt className="text-[15px] font-medium leading-6">{title}</dt>
          <dd className="mt-1 text-[15px] leading-6 text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** System layers from top to bottom; components on one layer sit side by side. */
function Architecture({ layers }) {
  return (
    <ol>
      {layers.map((layer, i) => (
        <li key={layer[0].name}>
          {i > 0 && <ArrowDown size={16} aria-hidden="true" className="mx-auto my-2 text-slate-400" />}
          <ul className={`grid gap-3 ${columns[layer.length] ?? 'sm:grid-cols-2'}`}>
            {layer.map(({ name, tech, text }) => (
              <li key={name} className="rounded-md border border-line p-4">
                <p className="text-[15px] font-medium leading-6">{name}</p>
                <p className="text-[13px] leading-5 text-accent">{tech}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

/** Full case study in a native modal dialog, which handles focus and Escape. */
export default function CaseStudyDialog({ project, onClose }) {
  const ref = useRef(null)
  const { id, title, status, summary, problem, built, note, shots } = project
  const study = caseStudies[id]

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="case-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-white p-0 text-ink md:m-auto md:h-[calc(100dvh-4rem)] md:w-[calc(100%-4rem)] md:max-w-[64rem] md:rounded-lg"
    >
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-white pl-5 pr-2 md:pl-10 md:pr-4">
        <p className="label">Case study</p>
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close case study"
          className="grid h-11 w-11 place-items-center transition-colors duration-200 hover:text-accent focus-visible:-outline-offset-4"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-10 px-5 py-8 md:px-10 md:py-10">
        <header>
          <p className="label !text-accent">{status}</p>
          <h2 id="case-title" className="mt-2 text-3xl font-bold leading-tight tracking-[-0.02em] md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{summary}</p>
        </header>

        {shots && <ProjectShots title={title} shots={shots} />}

        <div className="grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-12">
          <section className="md:col-span-5">
            <h3 className="text-xl font-semibold tracking-tight">Problem</h3>
            <p className="mt-4 text-[15px] leading-6">{problem}</p>
            {note && (
              <>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">Current scope</h3>
                <p className="mt-4 text-[15px] leading-6">{note}</p>
              </>
            )}
          </section>
          <section className="md:col-span-7">
            <h3 className="text-xl font-semibold tracking-tight">Implementation</h3>
            <BulletList items={built} className="mt-4" />
          </section>
        </div>

        <Block title="Features">
          <DetailGrid items={study.features} />
        </Block>
        {study.technical && (
          <Block title={study.technicalTitle ?? 'Technical details'}>
            <DetailGrid items={study.technical} />
          </Block>
        )}
        <Block title="Architecture">
          <Architecture layers={study.architecture} />
        </Block>
        <Block title="Technology stack">
          <DetailGrid items={study.stack} />
        </Block>
      </div>
    </dialog>
  )
}
