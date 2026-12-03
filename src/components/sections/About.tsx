import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'motion/react'
import { profile, services } from '../../data/profile.ts'
import type { Stat } from '../../types.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'
import { fadeUp, stagger } from '../ui/motion.ts'
import { card } from '../ui/styles.ts'

function format(stat: Stat, value: number) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: stat.decimals ?? 0,
    maximumFractionDigits: stat.decimals ?? 0,
  })
}

/** Counts up from zero the first time it scrolls into view. */
function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, stat.value, { duration: 1.6, ease: 'easeOut', onUpdate: setValue })
    return () => controls.stop()
  }, [inView, stat.value])

  return (
    <span
      ref={ref}
      aria-label={`${stat.prefix ?? ''}${format(stat, stat.value)}${stat.suffix ?? ''}`}
    >
      {stat.prefix}
      {format(stat, value)}
      {stat.suffix}
    </span>
  )
}

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          {profile.about.map((paragraph, i) => (
            <Reveal key={paragraph} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}

          {services.map(({ title, description, icon: Icon }) => (
            <Reveal key={title} delay={0.2}>
              <div className={`${card} flex gap-4 p-5 hover:border-accent/40`}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <motion.dl
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 content-start gap-4"
        >
          {profile.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className={`${card} flex flex-col-reverse justify-end p-6 hover:border-accent/40`}
            >
              <dt className="mt-2 text-sm leading-snug text-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-accent sm:text-4xl">
                <CountUp stat={stat} />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </Section>
  )
}
