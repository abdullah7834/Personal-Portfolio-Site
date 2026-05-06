'use client'

import { motion, type Variants } from 'framer-motion'
import { PERSONAL } from '@/lib/data'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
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

function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="group grid h-9 w-9 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/40 hover:text-white"
    >
      <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#090d18]/60 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#869B7E] text-xs font-bold text-slate-900 shadow-md shadow-[#869B7E]/25">
                {PERSONAL.initials}
              </span>
              <span className="text-sm font-semibold text-slate-200">{PERSONAL.name}</span>
            </a>
            <p className="text-xs text-slate-500">{PERSONAL.title}</p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
              {navLinks.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className="text-xs text-slate-500 transition-colors hover:text-slate-300"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right — socials + back to top */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/8 bg-white/4 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#869B7E]/35 hover:text-white"
              >
                {s.icon}
              </a>
            ))}
            <BackToTop />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/[0.04] pt-6 text-center">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} {PERSONAL.name}. Crafted with Next.js, Tailwind CSS &amp; a lot of coffee.
          </p>
        </div>
      </div>
    </footer>
  )
}
