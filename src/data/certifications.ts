import udemy from '../assets/images/udemy.png'
import ethnus from '../assets/images/ethnus.png'
import smartInternz from '../assets/images/smartinternz_logo.jpg'
import hackerrank from '../assets/images/hackerrank_logo.jpg'
import spokenTutorial from '../assets/images/spoken.jpeg'
import type { Certification } from '../types'

export const certifications: Certification[] = [
  {
    title: 'Web Development',
    description: 'The Complete 2024 Web Development Bootcamp',
    issuer: 'Udemy',
    category: 'Web Development',
    date: '2024-12-29',
    image: udemy,
    url: 'https://www.udemy.com/certificate/UC-5b19622b-276d-4052-9221-fe5b723403ee/',
  },
  {
    title: 'Java Programming',
    description: 'Advanced Java Programming Certificate',
    issuer: 'IIT Bombay',
    category: 'Java',
    date: '2024-08-03',
    image: spokenTutorial,
    url: 'https://drive.google.com/file/d/1MQVDPkhQZ4oUocxxZKDHf6za5rGXSRyC/view?usp=drive_link',
  },
  {
    title: 'AI & ML',
    description: 'Machine Learning Certificate',
    issuer: 'SmartInternz',
    category: 'AI / ML',
    date: '2023-12-25',
    image: smartInternz,
    url: 'https://drive.google.com/file/d/1t2RNhc0WRfA0L-TUmMQ8yj6E-Ppu_0lX/view?usp=sharing',
  },
  {
    title: 'MERN Full Stack Web Development',
    description: 'Full Stack Development Certificate',
    issuer: 'Ethnus',
    category: 'Web Development',
    date: '2023-12-21',
    image: ethnus,
    url: 'https://drive.google.com/file/d/1aAx_PjeARJ8_h2Y-NLfWOL5vPrGoxC_H/view?usp=sharing',
  },
  {
    title: 'Problem Solving',
    description: 'Problem Solving Certificate',
    issuer: 'HackerRank',
    category: 'Problem Solving',
    date: '2023-08-26',
    image: hackerrank,
    url: 'https://www.hackerrank.com/certificates/fa9352169af6',
  },
  {
    title: 'C++ Programming',
    description: 'Advanced C++ Programming Certificate',
    issuer: 'IIT Bombay',
    category: 'C++',
    date: '2022-05-07',
    image: spokenTutorial,
    url: 'https://drive.google.com/file/d/17Rx4T4YDsPKi39Jy5Yj1YhiL7biN95xq/view?usp=drive_link',
  },
  {
    title: 'Python (Basic)',
    description: 'Python (Basic) Certificate',
    issuer: 'HackerRank',
    category: 'Python',
    date: '2022-02-23',
    image: hackerrank,
    url: 'https://www.hackerrank.com/certificates/901dd341ccf7',
  },
]
