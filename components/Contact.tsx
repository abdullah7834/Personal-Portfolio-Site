'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { PERSONAL } from '@/lib/data'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

const channels = [
  {
    label: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone / WhatsApp',
    value: PERSONAL.phone,
    href: `tel:${PERSONAL.phone.replace(/\s/g, '')}`,
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h2.5a1 1 0 011 .76l1 4a1 1 0 01-.27.95L7.91 10.1a14 14 0 006 6l1.4-1.32a1 1 0 01.95-.27l4 1a1 1 0 01.74 1V19a2 2 0 01-2 2A17 17 0 013 5z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: PERSONAL.location,
    href: PERSONAL.locationLink,
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

const socials = [
  {
    label: 'GitHub',
    href: PERSONAL.github,
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.78.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 0Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: PERSONAL.linkedin,
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: `mailto:${PERSONAL.email}`,
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  async function onSubmit(data: ContactFormData) {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-[#869B7E]/25 bg-[#869B7E]/8 p-10 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-[#869B7E]/20">
          <svg className="h-7 w-7 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h3 className="text-xl font-semibold text-white">Message sent!</h3>
        <p className="max-w-xs text-sm text-slate-400">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
        >
          Send another
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Abdullah Javaid"
            autoComplete="name"
            {...register('name')}
            className={`form-input ${errors.name ? 'error' : ''}`}
          />
          {errors.name && (
            <p className="text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register('email')}
            className={`form-input ${errors.email ? 'error' : ''}`}
          />
          {errors.email && (
            <p className="text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="space-y-1.5">
        <label htmlFor="subject" className="block text-xs font-medium uppercase tracking-wide text-slate-400">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="Project inquiry, collaboration..."
          {...register('subject')}
          className={`form-input ${errors.subject ? 'error' : ''}`}
        />
        {errors.subject && (
          <p className="text-xs text-red-400">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wide text-slate-400">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me what you're building..."
          {...register('message')}
          className={`form-input resize-none ${errors.message ? 'error' : ''}`}
        />
        {errors.message && (
          <p className="text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Error banner */}
      <AnimatePresence>
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-red-500/20 bg-red-500/8 px-4 py-2.5 text-sm text-red-400"
          >
            Something went wrong. Please try emailing directly.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="group w-full inline-flex items-center justify-center rounded-full bg-[#869B7E] px-7 py-3.5 font-semibold text-slate-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#869B7E]/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? (
          <>
            <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending…
          </>
        ) : (
          <>
            Send Message
            <svg className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </>
        )}
      </button>
    </form>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#869B7E]/10 blur-3xl" aria-hidden />

      <div className="container relative mx-auto px-6">
        <motion.div
          className="mx-auto max-w-6xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/7 bg-white/4 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-[#869B7E]">
              Contact
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s build something <span className="shimmer-text">that ships</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Whether you have a SaaS idea, an ERP migration, or a manual workflow eating your team&apos;s hours — I&apos;d love to hear about it.
            </p>
          </motion.div>

          {/* Split layout */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            {/* Left — contact info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-sm leading-relaxed text-slate-400">
                Drop me a message and I&apos;ll respond within 24 hours. I&apos;m open to freelance projects,
                full-time roles, and interesting automation challenges.
              </p>

              {/* Channel cards */}
              <div className="space-y-3">
                {channels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.href.startsWith('http') ? '_blank' : undefined}
                    rel={ch.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-white/7 bg-white/[0.03] p-4 transition-all duration-300 hover:border-[#869B7E]/35 hover:bg-[#869B7E]/6"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#869B7E]/15 text-[#869B7E] transition-colors group-hover:bg-[#869B7E]/25">
                      {ch.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-widest text-slate-500">{ch.label}</div>
                      <div className="mt-0.5 truncate text-sm font-medium text-white">{ch.value}</div>
                    </div>
                    <svg className="ml-auto h-4 w-4 shrink-0 text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>

              {/* Social links */}
              <div className="flex items-center gap-3 pt-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/35 hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>

              {/* Resume CTA */}
              <a
                href={PERSONAL.resume}
                download
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/8 bg-white/4 px-6 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-[#869B7E]/35 hover:bg-[#869B7E]/10 hover:text-white"
              >
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
                </svg>
                Download Resume
              </a>
            </motion.div>

            {/* Right — form */}
            <motion.div
              variants={itemVariants}
              className="glass rounded-3xl p-7 sm:p-9"
            >
              <h3 className="mb-6 text-lg font-semibold text-white">Send a message</h3>
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
