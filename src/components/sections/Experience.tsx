import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { IoBriefcaseOutline, IoLocationOutline } from 'react-icons/io5'
import { experience, npmPackage } from '../../data/resume.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'
import { TagList } from '../ui/Tag.tsx'
import { card } from '../ui/styles.ts'

/** Turns the npm package name inside a highlight into a link. */
function withPackageLink(text: string): ReactNode {
  const [before, after] = text.split(npmPackage.name)
  if (after === undefined) return text
  return (
    <>
      {before}
      <a
        className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        href={npmPackage.url}
        target="_blank"
        rel="noreferrer"
      >
        {npmPackage.name}
      </a>
      {after}
    </>
  )
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  // The timeline line fills in as the list scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      description="Building production features for real users, from APIs and schemas to the UI."
    >
      <ol ref={listRef} className="relative space-y-10 pl-10 sm:pl-14">
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[15px] w-px bg-border sm:left-[19px]"
        />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-accent sm:left-[19px]"
        />

        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span
              aria-hidden
              className="absolute top-6 -left-10 flex size-8 items-center justify-center rounded-full border border-border bg-bg text-accent sm:-left-14 sm:size-10"
            >
              <IoBriefcaseOutline className="size-4" />
            </span>

            <Reveal from="right">
              <article className={`${card} group p-6 hover:border-accent/40 sm:p-8`}>
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                      <span className="font-medium text-fg">{job.company}</span>
                      <span className="inline-flex items-center gap-1 text-sm">
                        <IoLocationOutline className="size-4" aria-hidden />
                        {job.location}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs ${
                      job.current ? 'bg-accent/10 text-accent' : 'bg-surface-2 text-muted'
                    }`}
                  >
                    {job.current && (
                      <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                    )}
                    {job.period}
                  </span>
                </header>

                <ul className="mt-5 space-y-3">
                  {job.highlights.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-muted">
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{withPackageLink(point)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <TagList items={job.techStack} />
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
