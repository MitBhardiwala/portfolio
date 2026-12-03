import type { IconType } from 'react-icons'

export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export type ContactInfo = {
  label: string
  value: string
  href?: string
  icon: IconType
}

export type SocialLink = {
  label: string
  href: string
  icon: IconType
}

export type Stat = {
  /** Number to count up to. */
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

export type Profile = {
  name: string
  firstName: string
  title: string
  avatar: string
  resumeUrl: string
  currently: string
  tagline: string
  /** Phrases that rotate in the hero: "I build …". */
  buildPhrases: string[]
  contacts: ContactInfo[]
  socials: SocialLink[]
  about: string[]
  stats: Stat[]
}

export type Service = {
  title: string
  description: string
  icon: IconType
}

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  highlights: string[]
  techStack: string[]
}

export type Education = {
  institution: string
  location: string
  period: string
  degree: string
  score: string
}

export type Skill = { name: string; icon?: IconType }

export type SkillGroup = {
  category: string
  skills: Skill[]
}

export type Project = {
  title: string
  category: string
  image: string
  techStack: string[]
  summary?: string
  highlights?: string[]
  featured?: boolean
  liveUrl?: string
  githubUrl?: string
}

export type Certification = {
  title: string
  description: string
  issuer: string
  category: string
  /** ISO date, e.g. 2024-12-29 */
  date: string
  image: string
  url: string
}
