import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { IoClose, IoDownloadOutline, IoMenu } from 'react-icons/io5'
import { profile } from '../../data/profile.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { SECTIONS } from '../../types.ts'
import { buttonPrimary, iconButton } from '../ui/styles.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

const SECTION_IDS = SECTIONS.map((s) => s.id)
const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')

export function Header() {
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape, and when the screen grows to desktop size.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const desktop = matchMedia('(min-width: 768px)')
    const onResize = () => desktop.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-border bg-bg/75 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-display font-semibold"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-sm text-accent-fg transition-transform duration-300 group-hover:rotate-[-8deg]">
            {initials}
          </span>
          <span className="hidden sm:inline">{profile.firstName}</span>
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-border bg-surface/60 p-1 backdrop-blur">
            {SECTIONS.map(({ id, label }) => (
              <li key={id} className="relative">
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                    active === id ? 'text-accent' : 'text-muted hover:text-fg'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.resumeUrl} download className={`${buttonPrimary} max-sm:hidden`}>
            <IoDownloadOutline className="size-4" aria-hidden />
            Resume
          </a>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <IoClose className="size-5" /> : <IoMenu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden"
          >
            <ul className="space-y-1 px-5 pt-2 pb-6">
              {SECTIONS.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base transition-colors ${
                      active === id ? 'bg-accent/10 text-accent' : 'text-muted hover:bg-surface-2'
                    }`}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-3">
                <a href={profile.resumeUrl} download className={`${buttonPrimary} w-full`}>
                  <IoDownloadOutline className="size-4" aria-hidden />
                  Download resume
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
