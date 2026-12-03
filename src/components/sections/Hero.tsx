import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { IoArrowDown, IoArrowForward, IoDownloadOutline } from 'react-icons/io5'
import { profile } from '../../data/profile.ts'
import { EASE_OUT, fadeUp, stagger } from '../ui/motion.ts'
import { buttonOutline, buttonPrimary, iconButton } from '../ui/styles.ts'

function RotatingPhrase({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2600)
    return () => clearInterval(id)
  }, [phrases.length])

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="text-accent"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <motion.div
        className="absolute -top-32 left-1/4 size-[28rem] rounded-full bg-accent/20 blur-3xl"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-0 bottom-0 size-[24rem] rounded-full bg-sky-500/15 blur-3xl"
        animate={{ x: [0, -50, 20, 0], y: [0, -30, -60, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export function Hero() {
  const words = profile.name.split(' ')

  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh items-center pt-24 pb-16"
      aria-label="Introduction"
    >
      <Backdrop />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_auto]">
        <motion.div variants={stagger(0.12, 0.2)} initial="hidden" animate="show">
          <motion.p
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Currently {profile.currently}
          </motion.p>

          <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span
              variants={fadeUp}
              className="mb-2 block text-2xl font-medium text-muted sm:text-3xl"
            >
              Hi, I'm
            </motion.span>
            {words.map((word) => (
              <span
                key={word}
                className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom"
              >
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: '110%' },
                    show: { y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fadeUp} className="mt-5 text-xl text-fg sm:text-2xl">
            {profile.title}. I build <RotatingPhrase phrases={profile.buildPhrases} />
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={`${buttonPrimary} group`}>
              View my work
              <IoArrowForward
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </a>
            <a href={profile.resumeUrl} download className={buttonOutline}>
              <IoDownloadOutline className="size-4" aria-hidden />
              Download resume
            </a>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-8 flex items-center gap-2">
            {profile.socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={iconButton}
                >
                  <Icon className="size-[18px]" aria-hidden />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT }}
          className="relative mx-auto hidden size-64 sm:block lg:size-72"
        >
          <motion.div
            aria-hidden
            className="absolute -inset-1 rounded-[2.5rem] bg-[conic-gradient(from_0deg,var(--accent),transparent_30%,#38bdf8,transparent_70%,var(--accent))] opacity-70 blur-sm"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="relative flex size-full items-center justify-center rounded-[2.25rem] border border-border bg-surface"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              width={200}
              height={196}
              className="size-48 object-contain lg:size-52"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-accent sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.4 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <IoArrowDown className="size-5" />
      </motion.a>
    </section>
  )
}
