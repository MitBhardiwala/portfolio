import { motion } from 'motion/react'
import { IoArrowForward, IoLogoGithub, IoOpenOutline } from 'react-icons/io5'
import { projects } from '../../data/projects.ts'
import type { Project } from '../../types.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'
import { TagList } from '../ui/Tag.tsx'
import { fadeUp, stagger } from '../ui/motion.ts'
import { buttonOutline, buttonPrimary } from '../ui/styles.ts'

const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonPrimary}>
          <IoOpenOutline className="size-4" aria-hidden />
          Live demo
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className={buttonOutline}>
          <IoLogoGithub className="size-4" aria-hidden />
          Source code
        </a>
      )}
    </div>
  )
}

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  const href = project.liveUrl ?? project.githubUrl
  return (
    <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <Reveal from={flip ? 'right' : 'left'} className={flip ? 'lg:order-2' : ''}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title}`}
          className="group relative block overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-2xl shadow-black/10"
        >
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 bottom-4 flex translate-y-3 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-zinc-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View project <IoArrowForward className="size-4" aria-hidden />
          </span>
        </a>
      </Reveal>

      <Reveal from={flip ? 'left' : 'right'} delay={0.1}>
        <p className="font-mono text-sm text-accent">Featured project</p>
        <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{project.title}</h3>
        {project.summary && (
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
        )}
        {project.highlights && (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((point) => (
              <li key={point} className="flex gap-3 text-muted">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent/70" />
                {point}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6">
          <TagList items={project.techStack} />
        </div>
        <div className="mt-7">
          <ProjectLinks project={project} />
        </div>
      </Reveal>
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.liveUrl ?? project.githubUrl
  return (
    <motion.li variants={fadeUp}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/70 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
      >
        <div className="overflow-hidden border-b border-border">
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 p-5">
          <div>
            <h4 className="font-display font-semibold transition-colors group-hover:text-accent">
              {project.title}
            </h4>
            <p className="mt-1 text-sm text-muted">{project.category}</p>
          </div>
          {project.githubUrl && (
            <IoLogoGithub
              className="size-5 shrink-0 text-muted transition-colors group-hover:text-accent"
              aria-hidden
            />
          )}
        </div>
      </a>
    </motion.li>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      description="A selection of full-stack projects, from AI-assisted tooling to real-time booking."
    >
      <div className="space-y-20 sm:space-y-28">
        {featured.map((project, i) => (
          <FeaturedProject key={project.title} project={project} flip={i % 2 === 1} />
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-xl font-semibold">More projects</h3>
          </Reveal>
          <motion.ul
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {others.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.ul>
        </div>
      )}
    </Section>
  )
}
