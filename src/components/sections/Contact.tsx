import { lazy, Suspense, useState } from 'react'
import { IoCheckmark, IoCopyOutline } from 'react-icons/io5'
import { profile } from '../../data/profile.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'
import { card, iconButton } from '../ui/styles.ts'

const ContactForm = lazy(() => import('./ContactForm.tsx'))

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; the mailto link next to this still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`${iconButton} size-8`}
      aria-label={copied ? 'Email copied' : 'Copy email address'}
    >
      {copied ? (
        <IoCheckmark className="size-4 text-accent" />
      ) : (
        <IoCopyOutline className="size-4" />
      )}
    </button>
  )
}

export function Contact() {
  const email = profile.contacts.find((c) => c.label === 'Email')

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together"
      description="Have a role, a project or a question? Send a message and I'll get back to you."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal from="left" className="space-y-4">
          {profile.contacts.map(({ label, value, href, icon: Icon }) => (
            <div
              key={label}
              className={`${card} flex items-center gap-4 p-4 hover:border-accent/40`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs tracking-wider text-muted uppercase">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="block truncate font-medium transition-colors hover:text-accent"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-medium">{value}</p>
                )}
              </div>
              {label === 'Email' && email && <CopyEmailButton email={email.value} />}
            </div>
          ))}

          <div className="flex gap-2 pt-2">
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
          </div>
        </Reveal>

        <Reveal from="right" delay={0.1}>
          <div className={`${card} p-6 sm:p-8`}>
            <Suspense fallback={<div className="min-h-80" aria-busy="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
