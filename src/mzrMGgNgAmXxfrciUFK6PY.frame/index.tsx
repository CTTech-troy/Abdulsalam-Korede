import { Github, Linkedin } from '../shared/site/SocialIcons'
import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Download, Mail } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { TextLink } from '../shared/site/Buttons'
import type { Navigate } from '../shared/site/types'
import { profile } from '../shared/data/profile'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Contact(props: Props) {
  const { state, enquiry: initialEnquiry, onNavigate } = { ...args, ...props }
  const nav: Navigate = onNavigate ?? (() => {})
  const reduce = useReducedMotion()

  const [form, setForm] = useState({
    name: '',
    email: state === 'error' ? 'amara@' : '',
    company: '',
    enquiry: initialEnquiry,
    message: '',
    website: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>(() => (state === 'error' ? validate({ name: '', email: 'amara@', message: '' }) : {}))
  const [sent, setSent] = useState(state === 'sent')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.website) return // honeypot: silently drop automated submissions
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    const subject = `${form.enquiry} — ${form.name}${form.company ? `, ${form.company}` : ''}`
    const body = `${form.message.trim()}\n\n${form.name}\n${form.email}${form.company ? `\n${form.company}` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <SiteShell
      current="contact"
      onNavigate={nav}
      title="Contact Abdulsalam Korede — Hire a Senior Backend & Full-Stack Engineer"
      description="Get in touch about senior backend, full-stack, fintech or application security roles and contract projects. Remote, across time zones."
    >
      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Let’s talk.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-fg-muted">
            For full-time roles, contract builds and security-minded reviews of payment or identity systems. The more you can
            tell me about the system and the team, the better my first reply will be.
          </p>
          <ul className="mt-10 space-y-4 text-sm">
            <li>
              <TextLink href={`mailto:${profile.email}`}>
                <Mail className="size-4" aria-hidden /> {profile.email}
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.linkedin} external>
                <Linkedin className="size-4" aria-hidden /> LinkedIn
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.github} external>
                <Github className="size-4" aria-hidden /> GitHub
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.cvUrl} download>
                <Download className="size-4" aria-hidden /> Download CV
              </TextLink>
            </li>
          </ul>
          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-fg-subtle">
            {profile.location}. {profile.arrangement}.
          </p>
        </div>

        <div className="min-w-0 rounded-xl border border-line bg-ink-raised p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                role="status"
                className="py-10"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check className="size-5" aria-hidden />
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">Your message is ready to send</h2>
                <p className="mt-3 max-w-md leading-relaxed text-fg-muted">
                  Your email app has opened with the message filled in. Send it from there, or write to{' '}
                  <a href={`mailto:${profile.email}`} className="text-fg underline underline-offset-4">
                    {profile.email}
                  </a>{' '}
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  Edit the message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <fieldset>
                  <legend className="text-sm font-medium">What is this about?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {enquiryTypes.map((t) => (
                      <label
                        key={t}
                        className={`inline-flex min-h-11 max-w-full cursor-pointer items-center rounded-full border px-4 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                          form.enquiry === t ? 'border-fg bg-fg text-ink' : 'border-line-strong text-fg-muted hover:text-fg'
                        }`}
                      >
                        <input
                          type="radio"
                          name="enquiry"
                          value={t}
                          checked={form.enquiry === t}
                          onChange={set('enquiry')}
                          className="sr-only"
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Your name" error={errors.name}>
                    <input id="name" placeholder="Amara Okafor" autoComplete="name" maxLength={100} value={form.name} onChange={set('name')} {...aria('name', errors)} className={inputClass(errors.name)} />
                  </Field>
                  <Field id="email" label="Work email" error={errors.email}>
                    <input id="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={160} value={form.email} onChange={set('email')} {...aria('email', errors)} className={inputClass(errors.email)} />
                  </Field>
                </div>
                <Field id="company" label="Company" hint="Optional">
                  <input id="company" autoComplete="organization" maxLength={120} value={form.company} onChange={set('company')} className={inputClass()} />
                </Field>
                <Field id="message" label="Message" error={errors.message} hint="The role or system, the stack, and the timeline">
                  <textarea id="message" rows={6} maxLength={4000} value={form.message} onChange={set('message')} {...aria('message', errors)} className={`${inputClass(errors.message)} h-auto py-3 leading-relaxed`} />
                </Field>

                {/* Honeypot: hidden from people, filled by bots */}
                <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-6 text-sm font-medium whitespace-nowrap text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-[#f0c369] active:scale-[0.98]"
                  >
                    Send enquiry
                  </button>
                  <p className="text-xs text-fg-subtle">Opens your email app. Nothing is stored on this site.</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </SiteShell>
  )
}

export const args = {
  state: 'default',
  enquiry: 'Full-time role',
}

export const argTypes = {
  state: { control: 'select', options: ['default', 'error', 'sent'] },
  enquiry: { control: 'radio', options: ['Full-time role', 'Contract project', 'Security review', 'Something else'] },
}

const enquiryTypes = ['Full-time role', 'Contract project', 'Security review', 'Something else']

function validate(f: { name: string; email: string; message: string }) {
  const e: Record<string, string> = {}
  if (!f.name.trim()) e.name = 'Please add your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter an email address I can reply to.'
  if (f.message.trim().length < 20) e.message = 'A sentence or two about the role or project, please.'
  return e
}

function aria(id: string, errors: Record<string, string>) {
  return errors[id] ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {}
}

function inputClass(error?: string) {
  return `block h-11 w-full rounded-lg border bg-ink px-3.5 text-base text-fg placeholder:text-fg-subtle transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent ${
    error ? 'border-[#e5796b]' : 'border-line-strong hover:border-fg-subtle'
  }`
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint && <span className="truncate text-xs text-fg-subtle">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#f0958a]">
          {error}
        </p>
      )}
    </div>
  )
}
