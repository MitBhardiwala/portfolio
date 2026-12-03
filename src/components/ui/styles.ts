/** Shared class lists, so buttons look the same wherever they're used. */
const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

export const buttonPrimary = `${base} bg-accent text-accent-fg shadow-lg shadow-accent/20 hover:-translate-y-0.5 hover:shadow-accent/35`

export const buttonOutline = `${base} border border-border bg-surface/60 text-fg backdrop-blur hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent`

export const iconButton =
  'inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/60 text-muted backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent'

export const card =
  'rounded-2xl border border-border bg-surface/70 backdrop-blur-sm transition-colors duration-300'
