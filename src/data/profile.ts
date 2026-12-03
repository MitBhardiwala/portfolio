import {
  IoLocationOutline,
  IoLogoFacebook,
  IoLogoGithub,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoMailOutline,
  IoPhonePortraitOutline,
} from 'react-icons/io5'
import { TbCode } from 'react-icons/tb'
import avatar from '../assets/images/my-avatar.png'
import type { Profile, Service } from '../types'

export const profile: Profile = {
  name: 'Mitkumar Bhardiwala',
  firstName: 'Mitkumar',
  title: 'MERN Stack Developer',
  avatar,
  resumeUrl: '/Mitkumar_Bhardiwala_Resume.pdf',
  currently: 'MERN Stack Intern at Rengy',
  tagline:
    'Full-stack developer working with React, Node.js, TypeScript, Express and MongoDB. I own features end to end, from database schema to UI.',
  buildPhrases: [
    'full-stack web apps',
    'secure REST APIs',
    'real-time features',
    'admin dashboards',
  ],
  contacts: [
    {
      label: 'Email',
      value: 'meetbhardiwala@gmail.com',
      href: 'mailto:meetbhardiwala@gmail.com',
      icon: IoMailOutline,
    },
    {
      label: 'Phone',
      value: '+91 9313042880',
      href: 'tel:+919313042880',
      icon: IoPhonePortraitOutline,
    },
    { label: 'Location', value: 'Ankleshwar, Gujarat', icon: IoLocationOutline },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/MitBhardiwala/', icon: IoLogoGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mitbhardiwala/', icon: IoLogoLinkedin },
    { label: 'Facebook', href: 'https://www.facebook.com/meet.bhardiwala.9', icon: IoLogoFacebook },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/meet_bhardiwala_0763/',
      icon: IoLogoInstagram,
    },
  ],
  about: [
    'I am a MERN stack developer who builds full-stack web applications with React, Node.js, TypeScript, Express and MongoDB. I graduated in Computer Science and Engineering from VIT Chennai in 2025.',
    'I have built HRMS and asset-management modules with role-based access and real-time notifications, cut average API response time by 60% through query optimisation, and published an open-source n8n integration on npm with 1,540+ downloads. I enjoy owning features end to end, from database schema to UI.',
  ],
  stats: [
    { value: 60, suffix: '%', label: 'Faster average API response' },
    { value: 1540, suffix: '+', label: 'npm package downloads' },
    { value: 50, suffix: '+', label: 'Employees using HRMS modules I built' },
    { value: 8.79, decimals: 2, label: 'CGPA at VIT Chennai' },
  ],
}

export const services: Service[] = [
  {
    title: 'Full-stack web development',
    description:
      'React front ends backed by Node.js and Express APIs, with MongoDB or PostgreSQL behind them.',
    icon: TbCode,
  },
]
