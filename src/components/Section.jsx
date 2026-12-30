import { m } from 'framer-motion'
import Reveal from './Reveal'

/**
 * Shared section layout: heading in the left three columns, content in the
 * right nine. `stacked` puts the heading above full-width content instead.
 */
export default function Section({ id, title, intro, stacked = false, tinted = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative border-t border-line ${tinted ? 'bg-gradient-to-b from-white to-canvas to-[16rem]' : ''}`}
    >
      {tinted && <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-64" />}
      {/* Accent drawn along the section's top rule, aligned with the heading */}
      <div aria-hidden="true" className="container-page absolute inset-x-0 -top-px">
        <m.span
          className="block h-0.5 w-12 origin-left bg-accent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        />
      </div>
      <div className={`container-page relative py-16 md:py-24 ${stacked ? '' : 'grid gap-x-8 gap-y-8 lg:grid-cols-12'}`}>
        <Reveal className={stacked ? 'mb-10 md:mb-12' : 'lg:col-span-3'}>
          <h2 id={`${id}-title`} className="text-2xl font-semibold leading-tight tracking-tight md:text-[32px]">
            {title}
          </h2>
          {intro && <p className={`mt-3 text-muted ${stacked ? 'max-w-2xl' : 'max-w-md'}`}>{intro}</p>}
        </Reveal>
        {stacked ? children : <div className="lg:col-span-9">{children}</div>}
      </div>
    </section>
  )
}
