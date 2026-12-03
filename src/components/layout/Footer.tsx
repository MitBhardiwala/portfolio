import { IoArrowUp } from 'react-icons/io5'
import { profile } from '../../data/profile.ts'
import { iconButton } from '../ui/styles.ts'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} · Built with React, TypeScript and Tailwind CSS
          </p>
        </div>
        <div className="flex items-center gap-2">
          {profile.socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={iconButton}
            >
              <Icon className="size-[18px]" aria-hidden />
            </a>
          ))}
          <a href="#top" aria-label="Back to top" className={`${iconButton} ml-2`}>
            <IoArrowUp className="size-[18px]" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
