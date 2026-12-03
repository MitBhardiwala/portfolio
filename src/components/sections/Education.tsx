import { motion } from 'motion/react'
import { IoOpenOutline, IoSchoolOutline } from 'react-icons/io5'
import { certifications } from '../../data/certifications.ts'
import { education } from '../../data/resume.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'
import { fadeUp, stagger } from '../ui/motion.ts'
import { card } from '../ui/styles.ts'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Reveal>
            <h3 className="mb-5 font-display text-lg font-semibold">Education</h3>
          </Reveal>
          <ol className="space-y-4">
            {education.map((school, i) => (
              <li key={school.institution}>
                <Reveal delay={i * 0.1}>
                  <article className={`${card} flex gap-4 p-6 hover:border-accent/40`}>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <IoSchoolOutline className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="font-display font-semibold">{school.institution}</h4>
                        <span className="font-mono text-xs text-muted">{school.period}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{school.location}</p>
                      <p className="mt-3 text-fg">{school.degree}</p>
                      <p className="mt-2 inline-flex rounded-full bg-accent/10 px-3 py-0.5 text-sm font-medium text-accent">
                        {school.score}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <Reveal>
            <h3 className="mb-5 font-display text-lg font-semibold">Certifications</h3>
          </Reveal>
          <motion.ul
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3"
          >
            {certifications.map((cert) => (
              <motion.li key={cert.url} variants={fadeUp}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${card} group flex items-center gap-4 p-3.5 pr-5 hover:border-accent/40 hover:bg-surface-2`}
                >
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                    <img
                      src={cert.image}
                      alt=""
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium transition-colors group-hover:text-accent">
                      {cert.description}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">
                      {cert.issuer} ·{' '}
                      <time dateTime={cert.date}>{dateFormat.format(new Date(cert.date))}</time>
                    </span>
                  </span>
                  <IoOpenOutline
                    className="size-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
