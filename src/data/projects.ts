import onlineCompiler from '../assets/images/online-code-chalao.png'
import parkEase from '../assets/images/ParkEase.png'
import pathFinder from '../assets/images/path-finding-visualizer.png'
import youtubeClone from '../assets/images/youtube-clone.png'
import bikeShowroom from '../assets/images/online-bike-showroom.png'
import type { Project } from '../types'

/** Featured projects get a large card; the rest are listed under "More projects". */
export const projects: Project[] = [
  {
    title: 'Online Compiler',
    category: 'Web development',
    image: onlineCompiler,
    techStack: ['React', 'Node.js', 'AWS EC2', 'Docker', 'Gemini API'],
    featured: true,
    summary: 'A multi-language online compiler for C, C++, Python, JavaScript and PHP.',
    highlights: [
      'AI-powered code generation and debugging using the Gemini API.',
      'Code sharing, uploading, downloading and language conversion.',
      'Automated CI/CD with GitHub Actions for deployment.',
    ],
    liveUrl: 'https://online-compiler.mitbh.in',
  },
  {
    title: 'ParkEase',
    category: 'Web development',
    image: parkEase,
    techStack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Leaflet'],
    featured: true,
    summary:
      'A parking management platform connecting parking owners and users, with JWT-based authentication.',
    highlights: [
      'Owners list parking spaces; users discover, book and review spots on Leaflet maps.',
      'Admin controls for managing users, parking spaces, bookings and reviews.',
      'Socket.IO for real-time booking requests and accept/reject status updates.',
    ],
    githubUrl: 'https://github.com/MitBhardiwala/parking-managment-system',
  },
  {
    title: 'Path Finding Visualizer',
    category: 'Web development',
    image: pathFinder,
    techStack: [],
    githubUrl: 'https://github.com/MitBhardiwala/path-finding-visualizer',
  },
  {
    title: 'YouTube Clone',
    category: 'Web development',
    image: youtubeClone,
    techStack: [],
    githubUrl: 'https://github.com/MitBhardiwala/Youtube-Clone',
  },
  {
    title: 'Online Bike Showroom',
    category: 'Web development',
    image: bikeShowroom,
    techStack: [],
    githubUrl: 'https://github.com/MitBhardiwala/Online-Bike-Showroom',
  },
]
