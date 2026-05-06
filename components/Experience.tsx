'use client'

import { motion, type Variants } from 'framer-motion'
import { EXPERIENCES, CERTIFICATIONS, EDUCATION } from '@/lib/data'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="mx-auto max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Heading */}
          <motion.div variants={cardVariants} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/4 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-[#869B7E]">
              Experience
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Where I&apos;ve <span className="shimmer-text">shipped impact</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <ol className="relative mt-14 border-l border-white/[0.07] pl-6 sm:pl-10">
            {EXPERIENCES.map((exp, i) => (
              <motion.li
                key={`${exp.company}-${i}`}
                variants={itemVariants}
                className="relative mb-10 last:mb-0"
              >
                {/* Timeline dot */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: i * 0.15 }}
                  className="absolute -left-8.5 sm:-left-11.5 top-1 grid h-6 w-6 place-items-center rounded-full bg-[#869B7E] ring-4 ring-[#0b1020]"
                  aria-hidden
                >
                  <span className="h-2 w-2 rounded-full bg-white" />
                </motion.span>

                <motion.div
                  whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                  className="glass rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white sm:text-xl">{exp.title}</h3>
                      <p className="mt-1 text-[#869B7E] text-sm font-medium">{exp.company}</p>
                    </div>
                    <span className="self-start rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs font-medium text-slate-300 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{exp.description}</p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.achievements.map((a) => (
                      <li key={a} className="flex items-start gap-3 text-sm text-slate-300">
                        <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.li>
            ))}
          </ol>

          {/* Education + Certifications */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Education */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#869B7E]/15">
                  <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </span>
                <h3 className="text-base font-semibold text-white">Education</h3>
              </div>
              <div className="mt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{EDUCATION.degree}</h4>
                    <p className="mt-0.5 text-sm text-[#869B7E]">{EDUCATION.institution}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs font-medium text-slate-300">
                    {EDUCATION.period}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EDUCATION.courses.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-slate-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#869B7E]/15">
                  <svg className="h-5 w-5 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <h3 className="text-base font-semibold text-white">Certifications</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/6 bg-white/2 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{c.name}</div>
                      <div className="mt-0.5 text-xs text-slate-400">{c.issuer}</div>
                    </div>
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
