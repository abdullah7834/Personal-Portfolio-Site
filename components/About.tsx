'use client'

import { motion, type Variants } from 'framer-motion'
import { HIGHLIGHTS, FACTS, PERSONAL } from '@/lib/data'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

function HighlightIcon({ title }: { title: string }) {
  if (title === 'Document Intelligence') {
    return (
      <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9l-6-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3v6h6M9 13h6M9 17h4" />
      </svg>
    )
  }
  if (title === 'Cron-Driven Syncs') {
    return (
      <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
  if (title === 'ERP Transformations') {
    return (
      <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  }
  return (
    <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="mx-auto max-w-6xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/4 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-[#869B7E]">
              About Me
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Clean code. Reliable systems.{' '}
              <span className="shimmer-text">Real business impact.</span>
            </h2>
          </motion.div>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left card */}
            <motion.div variants={itemVariants} className="glass rounded-3xl p-8" style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09)' }}>
              <p className="text-base leading-relaxed text-slate-300">
                I build clean, reliable web applications and automation systems that remove manual work and help teams move faster.
                My focus is on practical, maintainable systems that deliver value without unnecessary complexity.
              </p>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {FACTS.map((f) => (
                  <div key={f.label} className="rounded-2xl border border-white/6 bg-white/2 p-4 text-center">
                    <dt className="text-[10px] uppercase tracking-widest text-slate-500">{f.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 rounded-2xl border border-white/6 bg-white/2 p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Core strengths</div>
                <ul className="mt-4 space-y-2.5">
                  {[
                    'Full-stack product development with Next.js, TypeScript, and automation.',
                    'Workflow design that replaces manual handoffs with reliable systems.',
                    'Secure platform architecture and user-focused UI design.',
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right column */}
            <div className="space-y-6">
              <motion.p variants={itemVariants} className="text-base leading-relaxed text-slate-300 md:text-lg">
                I&apos;m a software engineer with{' '}
                <span className="font-semibold text-white">1.5+ years</span> of hands-on experience building full-stack web
                applications and intelligent automation systems that genuinely eliminate the manual grind for the teams using them.
              </motion.p>
              <motion.p variants={itemVariants} className="text-base leading-relaxed text-slate-400">
                My work spans <span className="text-[#b4c6a8]">Next.js</span> frontends and{' '}
                <span className="text-[#b4c6a8]">Node.js / Python</span> backends, GraphQL APIs with{' '}
                <span className="text-[#b4c6a8]">Hasura &amp; Nhost</span>,{' '}
                <span className="text-[#b4c6a8]">Supabase</span> (PostgreSQL + Row-Level Security), and{' '}
                <span className="text-[#b4c6a8]">n8n</span> workflow automation — from recruitment portals and visa-tracking
                dashboards to ERP accounting pipelines.
              </motion.p>

              <motion.div
                variants={containerVariants}
                className="grid gap-4 sm:grid-cols-2"
              >
                {HIGHLIGHTS.map((h) => (
                  <motion.div
                    key={h.title}
                    variants={itemVariants}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                    className="glass rounded-2xl p-5 cursor-default"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#869B7E]/15">
                      <HighlightIcon title={h.title} />
                    </div>
                    <h3 className="text-sm font-semibold text-white">{h.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{h.text}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social links */}
              <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/40 hover:text-white"
                >
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.78.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 0Z" />
                  </svg>
                </a>
                <a
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/40 hover:text-white"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${PERSONAL.email}`}
                  aria-label="Send email"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/40 hover:text-white"
                >
                  <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
