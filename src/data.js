// All site content lives here. Edit this file to update the site —
// no need to touch the components.

export const profile = {
  name: 'Badhan Das',
  role: 'Full-stack developer',
  // Hero headline. The last line is set extra large.
  headline: ['I build web &', 'mobile apps', 'people actually'],
  headlineLast: 'use.',
  intro:
    "I'm Badhan Das, a full-stack developer in Chattogram, Bangladesh. Final-year CSE at East Delta University.",
  location: 'Chattogram, Bangladesh',
  availability: 'Available for junior software engineer roles',
  email: 'contact.badhandas@gmail.com',
  github: 'https://github.com/badhan7700',
  linkedin: 'https://www.linkedin.com/in/badhandas01/',
  // CV lives at public/cv.pdf. Leave cvUrl empty to hide every CV button.
  cvUrl: './Badhan_Das.pdf',
  // Small link above the headline. Set to null to hide.
  banner: { label: 'Thesis', text: 'Defended my research on Bangla handwriting recognition, Nov 2026', href: '#research' },
}

export const about = {
  // Words inside [brackets] are set in red.
  heading: 'From servo motors to [React Native].',
  paragraphs: [
    'I started with C and C++, wiring RFID readers and servo motors, and moved up the stack from there.',
    'Today I build full-stack apps with **React, React Native and Node.js**, backed by MongoDB or Supabase.',
  ],
  focus: ['Full-stack web', 'Mobile apps', 'REST APIs', 'Embedded C', 'Team hackathons'],
  facts: [
    ['Based in', 'Chattogram, Bangladesh'],
    ['Studying', 'B.Sc. CSE, final year'],
    ['CGPA', '3.59 / 4.00'],
    ['Open to', 'Junior software engineer roles'],
  ],
}

// Shown as rows: name | role + dates | details
export const journey = [
  {
    name: 'East Delta University',
    role: 'B.Sc. in Computer Science & Engineering',
    when: 'Sep 2022 to present',
    detail: "CGPA 3.59. Chairman's Distinguished Scholarship.",
    where: 'Chattogram',
  },
  {
    name: 'EDU Computer Club',
    role: 'Executive Board Member',
    when: '2024 to present',
    detail: 'Helping organise workshops, hackathons and collaborative projects for club members.',
    where: 'East Delta University',
  },
  {
    name: 'Programming Hero',
    role: 'National Hackathon',
    when: '2024',
    detail: 'Built FloodGuard Aid Network with my team. Also competed at IUPC, Premier University.',
    where: 'East West University, Dhaka',
  },
  {
    name: 'Apna College',
    role: 'Full Stack Web Development (Sigma 12.0)',
    when: 'In progress',
    detail: 'Structured full-stack training alongside university.',
    where: 'Online',
  },
  {
    name: 'Mohsin College',
    role: 'HSC, Science',
    when: '2021',
    detail: "GPA 5.00. Before that, SSC at St. Placid's School & College (2019), GPA 5.00.",
    where: 'Chattogram',
    muted: true,
  },
]

export const stack = [
  ['Language', 'JavaScript'],
  ['Language', 'TypeScript'],
  ['Language', 'C / C++'],
  ['UI library', 'React'],
  ['Mobile', 'React Native'],
  ['Markup', 'HTML & CSS'],
  ['Runtime', 'Node.js'],
  ['Database', 'MongoDB'],
  ['Backend', 'Supabase'],
  ['Tooling', 'Git & GitHub'],
  ['Platform', 'Vercel'],
]

// category must be one of the keys in projectFilters.
// image: put a screenshot in /public/projects/ and set image: './projects/name.png'.
// featured: true shows the project large; false puts it in the smaller grid.
export const projectFilters = { web: 'Web', mobile: 'Mobile', hardware: 'Hardware & C' }

export const projects = [
  {
    title: 'FloodGuard Aid Network',
    summary: 'Disaster relief platform connecting flood victims, volunteers and donors, with maps, geolocation and photo uploads.',
    label: 'Hackathon',
    labelValue: 'National Hackathon 2024',
    stack: ['React', 'Node.js', 'MongoDB'],
    category: 'web',
    featured: true,
    github: 'https://github.com/badhan7700/FloodGuard',
    live: '',
    image: '',
  },
  {
    title: 'Breez+',
    summary: 'Campus learning exchange app. Students trade study materials with an in-app coin system.',
    label: 'Team project',
    labelValue: 'Mobile app',
    stack: ['React Native', 'Supabase'],
    category: 'mobile',
    featured: true,
    github: 'https://github.com/badhan7700/breez-plus',
    live: '',
    image: '',
  },
  {
    title: 'Krishi',
    summary: 'Bangla web app for farmers, with sections for weather, crop storage tips and personal crop tracking. In progress.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    category: 'web',
    featured: false,
    github: 'https://github.com/badhan7700/krishi',
    image: '',
  },
  {
    title: 'RFID Access Control',
    summary: 'Door lock that checks RFID tags against an authorised list, then drives a servo and reports on an LCD.',
    stack: ['Embedded C', 'RFID', 'Servo'],
    category: 'hardware',
    featured: false,
    github: '',
    image: '',
  },
  {
    title: 'Food Service Manager',
    summary: 'Console app for a cafeteria: menu, billing and sales reports, with file-based storage.',
    stack: ['C / C++', 'File I/O'],
    category: 'hardware',
    featured: false,
    github: '',
    image: '',
  },
]

export const research = {
  title: 'How much damage can Bangla handwriting recognition take?',
  summary:
    'My undergraduate thesis measures where Bangla handwritten text recognition architectures start to fail when the input image is damaged in controlled, synthetic ways.',
  facts: [
    ['Full title', 'An Empirical Study on the Degradation Limits of Bangla Handwritten Text Recognition Architectures under Synthetic Image Damage'],
    ['Where', 'East Delta University'],
    ['Defended', 'November 2026'],
  ],
  link: '', // paper or repo link, once it is public
}