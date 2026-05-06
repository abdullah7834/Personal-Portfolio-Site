'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { PERSONAL, ROLES, STATS } from '@/lib/data'

function useTypewriter(words: readonly string[], typeSpeed = 70, pauseMs = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    const speed = deleting ? typeSpeed / 2 : typeSpeed

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1)
        setText(next)
        if (next === current) setTimeout(() => setDeleting(true), pauseMs)
      } else {
        const next = current.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setWordIndex((i) => i + 1)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typeSpeed, pauseMs])

  return text
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

export function Hero() {
  const role = useTypewriter(ROLES)

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-20"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#869B7E]/20 blur-3xl animate-blob" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-[26rem] w-[26rem] rounded-full bg-[#869B7E]/15 blur-3xl animate-blob" style={{ animationDelay: '3s' }} aria-hidden />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-[#869B7E]/10 blur-3xl animate-blob" style={{ animationDelay: '6s' }} aria-hidden />

      <div className="container relative mx-auto grid items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Left column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Available badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#869B7E]/30 bg-[#869B7E]/10 px-3 py-1 text-xs font-medium text-[#869B7E]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#869B7E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#869B7E]" />
              </span>
              Available for new projects
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="shimmer-text">{PERSONAL.name}</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-xl font-light text-slate-300 md:text-2xl"
          >
            <span className="text-slate-400">I&apos;m a</span>{' '}
            <span className="font-medium text-[#869B7E]">{role}</span>
            <span
              className="ml-0.5 inline-block w-[2px] animate-pulse bg-[#869B7E]"
              style={{ height: '1.1em', verticalAlign: 'text-bottom' }}
            />
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            {PERSONAL.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#869B7E] px-7 py-3.5 font-semibold text-slate-100 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-[#869B7E]/25 active:scale-[0.98]"
            >
              View My Work
              <svg className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-7 py-3.5 font-semibold text-slate-200 backdrop-blur transition-all duration-300 hover:border-[#869B7E]/40 hover:bg-[#869B7E]/10 hover:text-white active:scale-[0.98]"
            >
              Get in Touch
              <svg className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href={PERSONAL.resume}
              download
              className="group inline-flex items-center justify-center rounded-full border border-[#869B7E]/30 bg-[#869B7E]/8 px-7 py-3.5 font-semibold text-[#869B7E] transition-all duration-300 hover:border-[#869B7E]/55 hover:bg-[#869B7E]/15 active:scale-[0.98]"
            >
              <svg className="mr-2 h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
              Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={containerVariants}
            className="mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                className="glass rounded-2xl p-4 text-center cursor-default"
              >
                <dt className="text-2xl font-bold text-white sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right column — profile image */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-square">
            {/* Glow */}
            <div className="absolute inset-0 rounded-[2.25rem] bg-[#869B7E]/70 opacity-80 blur-2xl animate-glow-pulse" aria-hidden />
            {/* Spinning border */}
            <div className="absolute -inset-3 rounded-[2.5rem] border border-white/[0.07] animate-spin-slow" style={{ borderStyle: 'dashed' }} aria-hidden />

            {/* Photo */}
            <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] border border-white/[0.08] bg-[#0b1020] shadow-2xl shadow-[#869B7E]/12">
              <Image
                src="/profile.jpeg"
                alt="Abdullah Javaid — Full-Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 420px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0b1020]/40 via-transparent to-transparent" />
            </div>

            {/* Floating chip — n8n */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-6 top-10 glass rounded-2xl px-3 py-2 text-xs shadow-xl"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#869B7E]/20">
                  <svg className="h-4 w-4 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-white">n8n Workflows</div>
                  <div className="text-[10px] text-slate-400">AI + Cron Jobs</div>
                </div>
              </div>
            </motion.div>

            {/* Floating chip — Next.js */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute -right-4 top-1/2 glass rounded-2xl px-3 py-2 text-xs shadow-xl"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#869B7E]/20">
                  <svg className="h-4 w-4 text-[#869B7E]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.572 0C5.155 0 0 5.155 0 11.572c0 6.416 5.155 11.571 11.572 11.571 6.416 0 11.572-5.155 11.572-11.571C23.144 5.155 17.988 0 11.572 0zM9.298 17.14l-4.07-4.07 1.06-1.06 3.01 3.01 6.48-6.48 1.06 1.06-7.54 7.54z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-white">Next.js</div>
                  <div className="text-[10px] text-slate-400">+ TypeScript</div>
                </div>
              </div>
            </motion.div>

            {/* Floating chip — Frappe */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.4 }}
              className="absolute -bottom-4 left-10 glass rounded-2xl px-3 py-2 text-xs shadow-xl"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#869B7E]/20">
                  <svg className="h-4 w-4 text-[#869B7E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-white">Frappe / ERPNext</div>
                  <div className="text-[10px] text-slate-400">Custom DocTypes</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-[#869B7E] transition-colors"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <svg className="h-5 w-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </a>
    </section>
  )
}
