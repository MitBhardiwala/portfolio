import { useState, type ChangeEvent } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { AnimatePresence, motion } from 'motion/react'
import { IoCheckmarkCircle, IoPaperPlane } from 'react-icons/io5'
import { buttonOutline, buttonPrimary } from '../ui/styles.ts'

const FORMSPREE_FORM_ID = 'xgvvydad'

type ContactFields = {
  fullname: string
  email: string
  message: string
}

const EMPTY: ContactFields = { fullname: '', email: '', message: '' }

const inputClass =
  'w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg placeholder:text-muted/70 transition-colors outline-none focus:border-accent focus:ring-4 focus:ring-accent/15'

/**
 * Loaded lazily from Contact.tsx: @formspree/react bundles Stripe code, so it is kept
 * out of the initial download.
 */
export default function ContactForm() {
  const [state, handleSubmit, reset] = useForm<ContactFields>(FORMSPREE_FORM_ID)
  const [fields, setFields] = useState<ContactFields>(EMPTY)
  const [isValid, setIsValid] = useState(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setIsValid(e.target.form?.checkValidity() ?? false)
  }

  const sendAnother = () => {
    setFields(EMPTY)
    setIsValid(false)
    reset()
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.succeeded ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex min-h-80 flex-col items-center justify-center text-center"
          role="status"
        >
          <motion.span
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.1 }}
          >
            <IoCheckmarkCircle className="size-16 text-accent" aria-hidden />
          </motion.span>
          <h3 className="mt-4 font-display text-2xl font-semibold">Message sent</h3>
          <p className="mt-2 text-muted">Thanks for reaching out. I'll get back to you soon.</p>
          <button type="button" onClick={sendAnother} className={`${buttonOutline} mt-6`}>
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Name</span>
              <input
                type="text"
                name="fullname"
                className={inputClass}
                placeholder="Your name"
                autoComplete="name"
                required
                value={fields.fullname}
                onChange={onChange}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Email</span>
              <input
                type="email"
                name="email"
                className={inputClass}
                placeholder="you@company.com"
                autoComplete="email"
                required
                value={fields.email}
                onChange={onChange}
              />
              <ValidationError
                className="mt-2 text-sm text-red-500"
                field="email"
                prefix="Email"
                errors={state.errors}
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Message</span>
            <textarea
              name="message"
              rows={6}
              className={`${inputClass} resize-y`}
              placeholder="Tell me about the role or project…"
              required
              value={fields.message}
              onChange={onChange}
            />
            <ValidationError
              className="mt-2 text-sm text-red-500"
              field="message"
              prefix="Message"
              errors={state.errors}
            />
          </label>

          {state.errors && !state.submitting && (
            <p className="text-sm text-red-500" role="alert">
              Something went wrong sending your message. Please try again, or email me directly.
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid || state.submitting}
            className={`${buttonPrimary} group w-full sm:w-auto`}
          >
            {state.submitting ? (
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <IoPaperPlane
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            )}
            {state.submitting ? 'Sending…' : 'Send message'}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
