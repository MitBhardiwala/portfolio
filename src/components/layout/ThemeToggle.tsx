import { AnimatePresence, motion } from 'motion/react'
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5'
import { useTheme } from '../../hooks/useTheme.ts'
import { iconButton } from '../ui/styles.ts'

export function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const Icon = theme === 'dark' ? IoSunnyOutline : IoMoonOutline

  return (
    <button
      type="button"
      onClick={toggle}
      className={`${iconButton} overflow-hidden`}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25 }}
        >
          <Icon className="size-[18px]" aria-hidden />
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
