import { useState } from 'react'

/** Real application screenshots with a button per view. */
export default function ProjectShots({ title, shots }) {
  const [current, setCurrent] = useState(0)
  const shot = shots[current]

  return (
    <div className="rounded-lg border border-line bg-surface p-3 md:p-6">
      <div role="group" aria-label={`${title} screenshots`} className="mb-3 flex gap-1 md:mb-4">
        {shots.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={`min-h-11 rounded-md border px-4 text-sm font-medium transition-colors duration-200 ${
              i === current ? 'border-line bg-white text-accent' : 'border-transparent text-slate-600 hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <img
        key={shot.src}
        src={shot.src}
        alt={shot.alt}
        width="1440"
        height="860"
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded border border-line bg-white"
      />
      <p className="mt-3 text-[13px] leading-5 text-slate-600">Screenshot of the running application with sample content.</p>
    </div>
  )
}
