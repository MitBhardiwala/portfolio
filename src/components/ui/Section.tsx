import type { ReactNode } from 'react'
import type { SectionId } from '../../types.ts'
import { Reveal } from './Reveal.tsx'

type SectionProps = {
  id: SectionId
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 flex items-center gap-3 font-mono text-sm text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-lg text-muted">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
