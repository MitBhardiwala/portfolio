import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { ScrollProgress } from './components/layout/ScrollProgress.tsx'
import { About } from './components/sections/About.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Education } from './components/sections/Education.tsx'
import { Experience } from './components/sections/Experience.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { Skills } from './components/sections/Skills.tsx'

/** Links to the old tabbed site (e.g. mitbh.in/#portfolio) still land on the right section. */
const LEGACY_HASHES: Record<string, string> = {
  resume: 'experience',
  portfolio: 'projects',
  certification: 'education',
}

export default function App() {
  useEffect(() => {
    const target = LEGACY_HASHES[window.location.hash.slice(1)]
    if (target) {
      history.replaceState(null, '', `#${target}`)
      document.getElementById(target)?.scrollIntoView()
    }
  }, [])

  return (
    // Honour the visitor's "reduce motion" setting for every animation.
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
