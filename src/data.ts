// Language-agnostic data — text content lives in src/i18n.ts

export type ProProject = {
  id: string           // slug, also the key of the description in i18n.ts
  name: string
  domain: string
  url: string | null   // null = in progress
  tags: string[]
  color: string
  logoSrc?: string
  logoText?: { text: string; fontFamily: string } // wordmark shown when there is no logo file yet
  logoInvert?: boolean // force logo to white (for dark-on-transparent logos)
  inProgress?: boolean
}

export type PersonalProject = {
  id: string           // slug, also the key of the description in i18n.ts
  name: string
  githubUrl: string
  tags: string[]
  emoji: string
  color: string
}

export const professionalProjects: ProProject[] = [
  {
    id: 'pv-studio',
    name: 'PV Studio',
    domain: 'perrinevaelroquerestudio.com',
    url: 'https://www.perrinevaelroquerestudio.com/',
    tags: ['Next.js', 'Sanity', 'TypeScript', 'Tailwind'],
    color: '#a3a3a3',
    logoSrc: '/PVStudioClear2.png',
    logoInvert: true,
  },
  {
    id: 'gil-anselmi',
    name: 'Gil Anselmi — Photographe',
    domain: 'gilanselmi.com',
    url: 'https://gilanselmi.com',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    color: '#ec4899',
    logoSrc: '/GilAnselmiClear2.png',
  },
  {
    id: 'atelier-terre-libre',
    name: 'Atelier Terre Libre',
    domain: 'atelier-terre-libre.fr',
    url: 'https://www.atelier-terre-libre.fr',
    tags: ['Next.js', 'Sanity', 'TypeScript', 'Tailwind'],
    color: '#f1dd6a',
    logoSrc: '/atelierterrelibre.svg',
  },
  {
    id: 'ld-productions',
    name: 'LD Productions',
    domain: 'ld.productions',
    url: 'https://www.ld.productions',
    tags: ['Next.js', 'Sanity', 'TypeScript', 'Tailwind'],
    color: '#a7c4b0',
    logoSrc: '/ld-productions.svg',
    logoInvert: true,
  },
  {
    id: 'baylinc',
    name: 'Baylinc',
    domain: 'baylinc.fr',
    url: 'https://baylinc.fr',
    tags: ['Next.js', 'Sanity', 'GSAP', 'Tailwind'],
    color: '#eab308',
    logoSrc: '/baylinc.png',
  },
  {
    id: 'dix-huit-zero-cinq',
    name: 'Dix-huit zéro cinq',
    domain: 'dixhuitzerocinq.com',
    url: 'https://www.dixhuitzerocinq.com',
    tags: ['React', 'TypeScript', 'Tailwind'],
    color: '#f97316',
    logoSrc: '/dixhuitzerocinq.png',
  },
  {
    id: 'hugo-daquin',
    name: 'Maître Hugo Daquin — Avocat',
    domain: 'daquin-avocat.fr',
    url: 'https://daquin-avocat.fr',
    tags: ['Next.js', 'React', 'TypeScript'],
    color: '#e6dfd5',
    // No logo yet: wordmark set in the site's own typeface. Replace with logoSrc once a logo exists.
    logoText: { text: 'Hugo Daquin', fontFamily: "'Newsreader', Georgia, serif" },
  },
  {
    id: 'cherubins',
    name: 'Chérubins',
    domain: 'cherubins.vercel.app',
    url: 'https://cherubins.vercel.app',
    tags: ['Next.js', 'React', 'TypeScript'],
    color: '#e3120b',
    logoSrc: '/cherubins.svg',
    inProgress: true,
  },
  {
    id: 'natacha-goudchaux',
    name: 'Natacha Goudchaux — Architecte d\'intérieur',
    domain: 'natachagoudchaux.vercel.app',
    url: 'https://natachagoudchaux.vercel.app',
    tags: ['Next.js', 'Sanity', 'TypeScript', 'Tailwind'],
    color: '#c9a875',
    logoSrc: '/natacha-goudchaux.svg',
    inProgress: true, // ← passe à false (ou supprime) quand le site est livré
  },
]

// Projects mentioned without a public link or visual (prototypes, school work)
export type OtherProject = {
  id: string           // slug, also the key of the label/description in i18n.ts
  name: string
  tags: string[]
}

export const otherProjects: OtherProject[] = [
  { id: 'atelier-napoli', name: 'Atelier Napoli', tags: ['React', 'Prototype', 'UX'] },
  { id: 'sully', name: 'Sully', tags: ['React', 'Vite', 'Product'] },
  { id: 'jeu-entraineur', name: 'Jeu de l\'Entraîneur', tags: ['APIs', 'TypeScript', 'Vercel'] },
]

export const personalProjects: PersonalProject[] = [
  {
    id: 'ft_transcendence',
    name: 'ft_transcendence',
    githubUrl: 'https://github.com/elmikitozer/ft_transcendance',
    tags: ['TypeScript', 'NestJS', 'React', 'PostgreSQL', 'WebSocket', 'OAuth2'],
    emoji: '🏓',
    color: '#6366f1',
  },
  {
    id: 'ft_irc',
    name: 'ft_irc',
    githubUrl: 'https://github.com/elmikitozer/ft_irc',
    tags: ['C++', 'Sockets', 'IRC Protocol', 'Multi-clients'],
    emoji: '💬',
    color: '#8b5cf6',
  },
  {
    id: 'inception',
    name: 'inception',
    githubUrl: 'https://github.com/elmikitozer/inception',
    tags: ['Docker Compose', 'nginx', 'MariaDB', 'SSL/TLS'],
    emoji: '🐳',
    color: '#0ea5e9',
  },
  {
    id: 'minishell',
    name: 'minishell',
    githubUrl: 'https://github.com/elmikitozer/minishell',
    tags: ['C', 'UNIX', 'Parsing', 'Processes', 'Signals'],
    emoji: '🖥',
    color: '#10b981',
  },
]

type Experience = {
  id: number
  company: string
  tags: string[]
  color: string
  logoSrc?: string
  logoInitials: string
  logoBg: string
  logoPadding?: string
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Market Pay',
    tags: ['Java', 'Spring Boot', 'React', 'Node.js', 'LLM APIs', 'GCP'],
    color: '#6366f1',
    logoSrc: '/MP logo.png',
    logoInitials: 'MP',
    logoBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
  {
    id: 2,
    company: 'Thales',
    tags: ['Python', 'Excel VBA', 'Finance', '2.4M EUR'],
    color: '#0070c0',
    logoSrc: '/ThalesV2.png',
    logoInitials: 'TH',
    logoBg: 'linear-gradient(135deg, #0052a3, #0070c0)',
    logoPadding: '2px 4px',
  },
]

export type EducationItem = {
  id: number
  school: string
  period: string
  logoSrc: string
  featured?: boolean
}

export const education: EducationItem[] = [
  {
    id: 1,
    school: 'ESCP Business School',
    period: 'Sept – Déc 2026',
    logoSrc: '/logos/escp.png',
    featured: true,
  },
  {
    id: 2,
    school: 'École 42 Paris',
    period: 'Nov 2023 – Mai 2026',
    logoSrc: '/logos/42.png',
  },
  {
    id: 3,
    school: 'Master 2 MBFA',
    period: '2020 – 2022',
    logoSrc: '/logos/universite-paris.svg',
  },
  {
    id: 4,
    school: 'Licence Économie',
    period: '2019 – 2020',
    logoSrc: '/logos/sorbonne.svg',
  },
  {
    id: 5,
    school: 'Classe Préparatoire ECS',
    period: '2016 – 2018',
    logoSrc: '/logos/prepa.png',
  },
]

export type StackItem = {
  name: string
  devicon?: string
  logoSrc?: string
  color?: string
}

export const stack: StackItem[] = [
  { name: 'Java', devicon: 'devicon-java-plain' },
  { name: 'Python', devicon: 'devicon-python-plain' },
  { name: 'TypeScript', devicon: 'devicon-typescript-plain' },
  { name: 'React', devicon: 'devicon-react-original' },
  { name: 'Node.js', devicon: 'devicon-nodejs-plain' },
  { name: 'Spring Boot', devicon: 'devicon-spring-original' },
  { name: 'Docker', devicon: 'devicon-docker-plain' },
  { name: 'GCP', devicon: 'devicon-googlecloud-plain' },
  { name: 'LangChain', logoSrc: '/langchain.svg' },
  { name: 'OpenAI', logoSrc: '/openai.svg' },
  { name: 'Mistral AI', logoSrc: '/mistral.svg' },
]
