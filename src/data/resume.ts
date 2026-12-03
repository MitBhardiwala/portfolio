import { FaAws } from 'react-icons/fa'
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiN8N,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { TbApi, TbSql } from 'react-icons/tb'
import type { Education, Experience, SkillGroup } from '../types'

export const experience: Experience[] = [
  {
    role: 'MERN Stack Intern',
    company: 'Rengy Private Limited',
    location: 'Hyderabad, Telangana',
    period: 'Oct 2026 — Present',
    current: true,
    highlights: [
      'Enhanced Finance, AMC, Health Check and Net Metering modules with table filters, CSV exports, health check eligibility updates and automated payment hold tracking.',
      'Developed a Tool Audit module for technicians to submit monthly tool audit reports, and built an end-to-end Subscription Request module covering manager and finance approvals, including backend APIs, database schemas and automated status updates.',
      'Implemented application-wide dark mode with a consistent theme across the web application.',
    ],
    techStack: ['React', 'Node.js', 'TypeScript', 'Express', 'MongoDB'],
  },
  {
    role: 'MERN Stack Developer',
    company: 'Patoliya Infotech',
    location: 'Surat, Gujarat',
    period: 'Jun 2025 — Jun 2026',
    highlights: [
      'Refactored backend services and optimised database queries, reducing average API response time by 60%.',
      'Published the npm package @serphouse/n8n-nodes-serphouse, an open-source n8n integration for the Serphouse API with 1,540+ downloads.',
      'Built HRMS modules for 50+ employees with RBAC, real-time Socket.IO notifications, and secure REST APIs with password recovery and rate limiting.',
      'Implemented asset management with scalable CRUD operations, reusable components and client-side caching to reduce API calls.',
    ],
    techStack: ['React', 'Node.js', 'TypeScript', 'Express', 'MongoDB', 'PostgreSQL'],
  },
]

export const education: Education[] = [
  {
    institution: 'Vellore Institute of Technology',
    location: 'Chennai',
    period: '2021 — 2025',
    degree: 'B.Tech in Computer Science and Engineering',
    score: 'CGPA 8.79',
  },
  {
    institution: 'Chanderbala Modi Academy',
    location: 'Ankleshwar, Gujarat',
    period: '2019 — 2021',
    degree: 'Higher Secondary (12th)',
    score: '93%',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'SQL', icon: TbSql },
    ],
  },
  {
    category: 'Frameworks / Libraries',
    skills: [
      { name: 'React.js', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
  },
  {
    category: 'Tools / Platforms',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'AWS EC2', icon: FaAws },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Postman', icon: SiPostman },
      { name: 'Figma', icon: SiFigma },
    ],
  },
  {
    category: 'Technologies',
    skills: [
      { name: 'REST APIs', icon: TbApi },
      { name: 'JWT Authentication', icon: SiJsonwebtokens },
      { name: 'n8n', icon: SiN8N },
    ],
  },
]

export const npmPackage = {
  name: '@serphouse/n8n-nodes-serphouse',
  url: 'https://www.npmjs.com/package/@serphouse/n8n-nodes-serphouse',
}
