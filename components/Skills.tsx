'use client'

import { motion, type Variants } from 'framer-motion'
import { SKILL_GROUPS, TICKER_SKILLS, type SkillGroup } from '@/lib/data'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

function GroupIcon({ title }: { title: string }) {
  const cls = 'h-5 w-5 text-[#869B7E]'
  if (title === 'Frontend') return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
  if (title === 'Backend') return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
  )
  if (title === 'Database') return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7c0-1.657 3.582-3 8-3s8 1.343 8 3M4 7v5c0 1.657 3.582 3 8 3s8-1.343 8-3V7M4 12v5c0 1.657 3.582 3 8 3s8-1.343 8-3v-5" />
    </svg>
  )
  if (title === 'Automation & AI') return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
    </svg>
  )
  if (title === 'ERP / Low-Code') return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
  return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
      className="glass rounded-2xl p-6 cursor-default"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#869B7E]/15">
          <GroupIcon title={group.title} />
        </span>
        <h3 className="text-base font-semibold text-white">{group.title}</h3>
      </div>

      <ul className="space-y-3.5">
        {group.skills.map((skill, i) => (
          <li key={skill.name}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-200">{skill.name}</span>
              <span className="font-mono text-xs text-slate-500">{skill.level}%</span>
            </div>
            <div className="relative h-[5px] overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full origin-left"
                style={{
                  width: `${skill.level}%`,
                  background: 'linear-gradient(90deg, #869B7E, #b4c6a8)',
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.3,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.06 + i * 0.06,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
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
              Skills &amp; Stack
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              The toolkit I <span className="shimmer-text">ship with</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Built across SaaS dashboards, ERP systems, and automation platforms in production.
            </p>
          </motion.div>

          {/* Grid */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, i) => (
              <SkillCard key={group.title} group={group} index={i} />
            ))}
          </div>

          {/* Marquee ticker */}
          <motion.div
            variants={cardVariants}
            className="mt-14 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] py-4"
          >
            <div className="flex w-max animate-marquee gap-3 pr-3">
              {[...TICKER_SKILLS, ...TICKER_SKILLS].map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className="rounded-full border border-white/[0.08] bg-white/4 px-4 py-1.5 text-sm font-medium text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
