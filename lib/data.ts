// lib/data.ts — single source of truth for all portfolio content

export const PERSONAL = {
  name: 'Abdullah Javaid',
  initials: 'AJ',
  title: 'Full-Stack Developer & Automation Engineer',
  email: 'abdullahjavaid198@gmail.com',
  phone: '+92 333 8447132',
  location: 'Islamabad, Pakistan',
  locationLink: 'https://maps.google.com/?q=Islamabad,Pakistan',
  github: 'https://github.com/abdullah7834',
  linkedin: 'https://www.linkedin.com/in/abdullah-javaid-8b7475363/',
  resume: '/Abdullah-Javaid-Resume.pdf',
  tagline:
    'I build full-stack web apps and intelligent automation systems that quietly delete the manual grind — from recruitment portals and visa-tracking dashboards to ERP accounting pipelines and AI-driven document workflows.',
  available: true,
} as const

export const ROLES = [
  'Full-Stack Developer',
  'Workflow Automation Engineer',
  'ERP Specialist',
  'Next.js + n8n Builder',
] as const

export const STATS = [
  { value: '1.5+', label: 'Years building' },
  { value: '60%', label: 'Manual work cut' },
  { value: '5+', label: 'Portals automated' },
  { value: '80%', label: 'Faster response' },
] as const

export type Highlight = { title: string; text: string }

export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Document Intelligence',
    text: 'n8n + AI/OCR pipelines that auto-extract candidate data, fill the right fields, and attach files to the right slots.',
  },
  {
    title: 'Cron-Driven Syncs',
    text: 'Scheduled workflows that sync data, check statuses across government portals, and dispatch notifications without anyone lifting a finger.',
  },
  {
    title: 'ERP Transformations',
    text: 'Frappe/ERPNext systems that have replaced entire spreadsheet-based operations end-to-end.',
  },
  {
    title: 'Multi-Tenant SaaS',
    text: 'Next.js + Hasura/Supabase platforms with OAuth 2.0 and Row-Level Security for fine-grained role-based access.',
  },
]

export const FACTS = [
  { label: 'Based in', value: 'Islamabad, PK' },
  { label: 'Experience', value: '1.5+ Years' },
  { label: 'Focus', value: 'Web + Automation' },
  { label: 'Open to', value: 'Remote / Freelance' },
] as const

export type SkillEntry = { name: string; level: number }
export type SkillGroup = { title: string; skills: SkillEntry[] }

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'Next.js', level: 92 },
      { name: 'React.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'ShadCN UI', level: 88 },
      { name: 'HTML5 / CSS3', level: 95 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'GraphQL + Apollo', level: 88 },
      { name: 'Hasura', level: 85 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'Supabase / PostgreSQL', level: 90 },
      { name: 'RLS Policies', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 75 },
      { name: 'Nhost', level: 80 },
    ],
  },
  {
    title: 'Automation & AI',
    skills: [
      { name: 'n8n Workflows', level: 92 },
      { name: 'OpenAI API', level: 85 },
      { name: 'Claude API', level: 85 },
      { name: 'Cron Jobs', level: 90 },
    ],
  },
  {
    title: 'ERP / Low-Code',
    skills: [
      { name: 'Frappe Framework', level: 88 },
      { name: 'ERPNext', level: 85 },
      { name: 'DocTypes', level: 88 },
      { name: 'Custom Scripts', level: 85 },
    ],
  },
  {
    title: 'DevOps & Auth',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'GitHub / Git', level: 92 },
      { name: 'OAuth 2.0', level: 85 },
      { name: 'JWT', level: 88 },
    ],
  },
]

export const TICKER_SKILLS = [
  'Next.js', 'React', 'TypeScript', 'Tailwind', 'ShadCN', 'Node.js', 'Express',
  'Python', 'GraphQL', 'Hasura', 'Supabase', 'PostgreSQL', 'n8n', 'OpenAI',
  'Claude', 'Frappe', 'ERPNext', 'Docker', 'OAuth 2.0', 'JWT', 'Apollo', 'MongoDB',
]

export type ProjectCategory = 'fullstack' | 'backend' | 'automation'

export type Project = {
  title: string
  tagline: string
  org: string
  description: string
  highlights: string[]
  technologies: string[]
  categories: ProjectCategory[]
}

export const PROJECTS: Project[] = [
  {
    title: 'Manpower Agency',
    tagline: 'Centralized Recruitment & Visa Automation Platform',
    org: 'Internal Agency Platform',
    description:
      'A centralized operations platform supplying skilled labor to Saudi Arabia. Unifies Recruitment and Visa Processing modules and replaces manual stage-checking with automated data-sync pipelines, document intelligence, and AI-assisted processing.',
    highlights: [
      'AI/OCR document workflows that auto-fill forms & attach files',
      'n8n cron jobs syncing data from OEP, SVP, MOFA & GAMCA portals',
      'Reduced time-to-first-response by 80%',
      'OAuth 2.0 + Supabase Row-Level Security for role-based access',
    ],
    technologies: ['Next.js', 'Supabase', 'n8n', 'Docker', 'Playwright', 'OAuth 2.0', 'PostgreSQL'],
    categories: ['fullstack', 'automation'],
  },
  {
    title: 'Xpert Adviser',
    tagline: 'Multi-Tenant SaaS Consultancy Platform',
    org: 'Xecutors',
    description:
      'A scalable SaaS platform for consultancy firms managing foreign study visa applications end-to-end — from initial student inquiry through final visa approval — with multi-brand office support and per-tenant subdomain websites.',
    highlights: [
      'Multi-tenant architecture with per-agency branded subdomains',
      'Granular role-based access for owners, coordinators & consultants',
      'Real-time data via GraphQL + Hasura + Nhost',
      'AI content generation integrated (ChatGPT, DeepSeek)',
    ],
    technologies: ['Next.js', 'GraphQL', 'Hasura', 'Nhost', 'ShadCN', 'Tailwind CSS'],
    categories: ['fullstack'],
  },
  {
    title: 'Dropbox ERP',
    tagline: 'Saudi Embassy ERP & Document Automation',
    org: 'Islamic Manpower Promoters',
    description:
      'A low-code ERP platform built on Frappe/ERPNext to automate Saudi visa case tracking and document processing for a manpower agency, replacing a fully manual spreadsheet-based system.',
    highlights: [
      'Multi-stage workflow: Submitted → Review → Embassy → Approved',
      'Automated email/SMS notifications at every stage',
      'ERPNext Accounting integration for invoices & payment tracking',
      'Real-time case visibility & objection management',
    ],
    technologies: ['Frappe Framework', 'ERPNext', 'Python', 'Workflow Engine', 'RBAC'],
    categories: ['backend', 'automation'],
  },
]

export type Experience = {
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
}

export const EXPERIENCES: Experience[] = [
  {
    title: 'ERP Developer & Automation Engineer',
    company: 'Islamic Manpower Promoters (IMP)',
    period: 'Nov 2024 – Present',
    description:
      'Leading end-to-end digital transformation by designing and deploying a customized ERP system on the Frappe Framework, paired with intelligent n8n automation.',
    achievements: [
      'Built AI/OCR document-processing workflows in n8n that auto-extract data, populate fields, and attach files.',
      'Designed scheduled cron-job workflows that sync data and check statuses across external portals — replacing daily manual checks.',
      'Automated visa case tracking, batch Saudi Embassy submissions and multi-stage approvals, cutting manual processing time by 60%+.',
      'Replaced spreadsheet-based data entry with automated document generation pipelines using Python server scripts.',
      'Implemented role-based access across admin, case officer and applicant tiers with full ERPNext accounting integration.',
    ],
  },
  {
    title: 'Full-Stack Web Developer',
    company: 'Xecutors',
    period: 'Jan 2024 – Present',
    description:
      'Promoted from Web Development Intern to Full-Stack Developer based on consistent delivery and code quality. Building production SaaS in an agile team.',
    achievements: [
      'Built and maintained responsive, high-performance frontend components using Next.js, React and TypeScript.',
      'Integrated GraphQL (Apollo Client) with Hasura and Nhost backends for real-time data and scalable state management.',
      'Designed and consumed RESTful APIs in close collaboration with designers and backend engineers.',
      'Owned version control across multiple SaaS projects — branching strategies, PR reviews and clean commit hygiene.',
    ],
  },
]

export const CERTIFICATIONS = [
  { name: 'MERN Stack JavaScript Development', issuer: 'NAVTTC' },
  { name: 'Full-Stack Development with Django and Python', issuer: 'Coursera' },
  { name: 'JavaScript & HTML Certified', issuer: 'Certiport' },
]

export const EDUCATION = {
  degree: 'Bachelor of Science — Computer Science',
  institution: 'University of Chakwal',
  period: '2020 – 2024',
  courses: [
    'Data Structures & Algorithms',
    'Database Engineering',
    'Software Engineering',
    'Machine Learning',
    'OOP',
    'Networking',
  ],
}
