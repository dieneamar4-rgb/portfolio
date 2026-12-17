import { useRef, useState } from 'react'
import { CheckCircle2, Loader2, Mail, MapPin, Send, TriangleAlert } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { profile, whatsappUrl } from '../../data/profile'
import { useReveal } from '../../hooks/useReveal'
import { isContactConfigured, sendContactMessage, type ContactPayload } from '../../lib/contact'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcons, WhatsappIcon } from '../ui/SocialIcons'

type Errors = Partial<Record<keyof ContactPayload, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Contact() {
  const { t, l } = useLang()
  const ref = useRef<HTMLElement>(null)
  const [values, setValues] = useState<ContactPayload>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')
  useReveal(ref)

  const validate = (v: ContactPayload): Errors => {
    const e: Errors = {}
    if (v.name.trim().length < 2) e.name = t.contact.errors.name
    if (!EMAIL_RE.test(v.email.trim())) e.email = t.contact.errors.email
    if (v.message.trim().length < 10) e.message = t.contact.errors.message
    return e
  }

  const onChange = (field: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value }
    setValues(next)
    // Revalide en direct un champ déjà en erreur
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }))
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    if (honeypot) return // bot
    setStatus('sending')
    try {
      await sendContactMessage({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() })
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const field = (name: keyof ContactPayload, label: string, type: 'text' | 'email' | 'textarea') => {
    const id = `contact-${name}`
    const err = errors[name]
    const cls = `peer w-full rounded-xl border bg-white/[0.03] px-4 pt-6 pb-2 text-white outline-none transition placeholder-transparent focus:bg-white/[0.05] ${
      err ? 'border-rose-400/70' : 'border-line focus:border-accent'
    }`
    const props = {
      id,
      name,
      value: values[name],
      onChange: onChange(name),
      placeholder: label,
      'aria-invalid': Boolean(err),
      'aria-describedby': err ? `${id}-error` : undefined,
      required: true,
      className: cls,
    }
    return (
      <div className="relative">
        {type === 'textarea' ? (
          <textarea {...props} rows={5} className={`${cls} resize-y`} />
        ) : (
          <input {...props} type={type} autoComplete={name === 'name' ? 'name' : 'email'} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-2 left-4 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
        >
          {label}
        </label>
        {err && (
          <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-300">
            {err}
          </p>
        )}
      </div>
    )
  }

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute right-0 bottom-0 size-[30rem] rounded-full bg-accent/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading id="contact-title" kicker={t.contact.kicker} title={t.contact.title} />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div data-reveal>
            <p className="text-lg leading-relaxed text-white/85">{t.contact.intro}</p>
            <ul className="mt-8 space-y-4 text-muted">
              <li className="flex items-center gap-3">
                <Mail className="size-5 text-accent" aria-hidden />
                <a href={`mailto:${profile.email}`} className="transition hover:text-white">
                  {profile.email}
                </a>
              </li>
              {whatsappUrl && (
                <li className="flex items-center gap-3">
                  <WhatsappIcon className="size-5 text-accent" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp : ${profile.whatsapp}`}
                    className="transition hover:text-white"
                  >
                    {profile.whatsapp}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3">
                <MapPin className="size-5 text-accent" aria-hidden />
                {l(profile.location)}
              </li>
            </ul>
            <div className="mt-10">
              <SocialIcons />
            </div>
          </div>

          <form noValidate onSubmit={onSubmit} className="glass space-y-5 rounded-2xl p-6 sm:p-8" data-reveal>
            {!isContactConfigured && (
              <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
                {t.contact.notConfigured}
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              {field('name', t.contact.name, 'text')}
              {field('email', t.contact.email, 'email')}
            </div>
            {field('message', t.contact.message, 'textarea')}

            {/* Anti-spam : champ invisible pour les humains */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden
            />

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
              {status === 'sending' ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> {t.contact.sending}
                </>
              ) : (
                <>
                  <Send className="size-4" /> {t.contact.send}
                </>
              )}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle2 className="size-4" /> {t.contact.success}
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-rose-300">
                  <TriangleAlert className="size-4" /> {isContactConfigured ? t.contact.error : t.contact.notConfigured}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
