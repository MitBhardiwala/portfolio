import { motion } from 'motion/react'
import { skillGroups } from '../../data/resume.ts'
import { Section } from '../ui/Section.tsx'
import { fadeUp, stagger } from '../ui/motion.ts'
import { card } from '../ui/styles.ts'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I work with"
      description="The languages, frameworks and platforms I use day to day."
    >
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <motion.section
            key={group.category}
            variants={fadeUp}
            className={`${card} p-6 hover:border-accent/40`}
          >
            <h3 className="mb-5 font-display font-semibold">{group.category}</h3>
            <motion.ul variants={stagger(0.05)} className="flex flex-wrap gap-2.5">
              {group.skills.map(({ name, icon: Icon }) => (
                <motion.li
                  key={name}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    show: { opacity: 1, scale: 1 },
                  }}
                  whileHover={{ y: -3 }}
                  className="flex cursor-default items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {Icon && <Icon className="size-4 text-accent" aria-hidden />}
                  {name}
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>
        ))}
      </motion.div>
    </Section>
  )
}
