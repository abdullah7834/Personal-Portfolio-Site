'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { PROJECTS, type ProjectCategory } from '@/lib/data'

type FilterKey = 'all' | ProjectCategory

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'backend', label: 'Backend' },
  { key: 'automation', label: 'Automation' },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

function ProjectIcon({ index }: { index: number }) {
  const cls = 'h-6 w-6 text-slate-900'
  const icons = [
    <svg key="globe" className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>,
    <svg key="layers" className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>,
    <svg key="server" className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>,
  ]
  return icons[index % icons.length]
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const filtered = PROJECTS.filter(
    (p) => activeFilter === 'all' || p.categories.includes(activeFilter as ProjectCategory)
  )

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="mx-auto max-w-6xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Heading */}
          <motion.div variants={cardVariants} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/4 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-[#869B7E]">
              Featured Work
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Projects that <span className="shimmer-text">moved the needle</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Production systems I&apos;ve designed and shipped — every one replaced manual, error-prone work with reliable automation.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div variants={cardVariants} className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeFilter === f.key
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeFilter === f.key && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-[#869B7E]/18 border border-[#869B7E]/35"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </motion.div>

          {/* Project cards */}
          <div className="mt-10 space-y-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                {filtered.map((p, i) => (
                  <motion.article
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 80, damping: 18, delay: i * 0.08 }}
                    whileHover={{ y: -2, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                    className="group glass relative overflow-hidden rounded-3xl p-7 sm:p-9 cursor-default"
                  >
                    {/* Accent glow */}
                    <div
                      className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-[#869B7E]/8 blur-3xl transition-opacity duration-500 group-hover:opacity-[2.5]"
                      aria-hidden
                    />

                    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                      {/* Left */}
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-linear-to-br from-[#869B7E] to-[#b4c6a8] shadow-lg">
                            <ProjectIcon index={i} />
                          </span>
                          <div>
                            <h3 className="text-xl font-bold text-white sm:text-2xl">{p.title}</h3>
                            <div className="text-sm text-slate-400">
                              <span className="text-slate-300">{p.tagline}</span>
                              <span className="mx-2 text-slate-600">·</span>
                              <span className="italic">{p.org}</span>
                            </div>
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{p.description}</p>

                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                          {p.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                              <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right */}
                      <div className="flex flex-col justify-between gap-5">
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Tech Stack</div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {p.technologies.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-[#869B7E]/35 hover:text-white"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between rounded-2xl border border-white/6 bg-white/2 p-4">
                          <div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Status</div>
                            <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#869B7E]">
                              <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#869B7E] opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#869B7E]" />
                              </span>
                              In Production
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {p.categories.map((cat) => (
                              <span
                                key={cat}
                                className="rounded-full border border-white/8 bg-white/4 px-2.5 py-1 text-[10px] uppercase tracking-wider text-slate-400"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}

                {filtered.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 text-center text-slate-500"
                  >
                    No projects in this category yet.
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.p variants={cardVariants} className="mt-8 text-center text-sm text-slate-500">
            Several systems live behind client NDAs — happy to walk through architecture &amp; demos on request.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
