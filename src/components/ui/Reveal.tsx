import { motion, type HTMLMotionProps } from 'motion/react'
import { EASE_OUT } from './motion.ts'

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
  /** Direction the element slides in from. */
  from?: 'bottom' | 'left' | 'right'
}

const OFFSET = { bottom: { y: 24 }, left: { x: -32 }, right: { x: 32 } }

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ delay = 0, from = 'bottom', ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, ...OFFSET[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      {...props}
    />
  )
}
