/** Card image: a real screenshot, or the project's process as a small typographic diagram. */
export default function ProjectPreview({ project }) {
  const { shots, flow, title } = project

  if (shots) {
    return (
      <img
        src={shots[0].src}
        alt={shots[0].alt}
        width="1440"
        height="860"
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover object-left-top"
      />
    )
  }

  return (
    <div className="flex aspect-[16/10] flex-col bg-surface px-5 py-3 sm:px-8 sm:py-6">
      <ol aria-label={`How ${title} works`} className="flex flex-1 flex-col">
        {flow.map(({ step, tech }, i) => (
          <li
            key={step}
            className="flex flex-1 items-center gap-3 border-slate-300 text-[13px] leading-5 sm:gap-4 sm:text-[15px] [&:not(:first-child)]:border-t"
          >
            <span aria-hidden="true" className="w-4 shrink-0 font-medium tabular-nums text-accent">
              {i + 1}
            </span>
            <span className="flex-1 font-medium">{step}</span>
            <span className="text-right text-slate-600">{tech}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
