/** Numbered steps on a shared grid; the order carries meaning. */
export default function StepList({ steps, className = '' }) {
  return (
    <ol className={`grid gap-x-8 ${className}`}>
      {steps.map(({ title, text }, i) => (
        <li key={title} className="flex gap-4 border-t border-line py-5">
          <span aria-hidden="true" className="w-5 shrink-0 text-sm font-medium leading-6 tabular-nums text-accent">
            {i + 1}
          </span>
          <div>
            <h3 className="font-semibold leading-6">{title}</h3>
            <p className="mt-1 text-[15px] leading-6 text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
