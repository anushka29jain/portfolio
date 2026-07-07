// Central place for all portfolio content.
// Edit this file to update the site without touching component code.

export const personal = {
  name: 'Anushka Jain',
  roles: ['Full Stack Developer', 'AI & Machine Learning Student', 'MERN Stack Enthusiast'],
  tagline: "I build scalable web apps and intuitive experiences — powered by curiosity and code.",
  email: 'anushkajain2901@gmail.com',
  phone: '9311760561',
  location: 'Delhi, India',
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    twitter: 'https://twitter.com/',
  },
  resumeUrl: '/resume.pdf',
}

export const aboutStats = [
  { label: 'Hackathons', value: 5, suffix: '+' },
  { label: 'Projects Built', value: 8, suffix: '+' },
  { label: 'Coding Questions Solved', value: 200, suffix: '+' },
  { label: 'Months of Experience', value: 14, suffix: '+' },
]

export const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Artificial Intelligence & Machine Learning',
    school: 'Guru Gobind Singh Indraprastha University',
    period: '2024 – 2028',
    detail: 'CGPA: 7.75',
  },
  {
    degree: 'Class XII (CBSE)',
    field: 'Science',
    school: 'Ryan International School',
    period: '2023 – 2024',
    detail: null,
  },
  {
    degree: 'Class X (CBSE)',
    field: 'General',
    school: 'Ryan International School',
    period: '2021 – 2022',
    detail: null,
  },
]

export const skillGroups = [
  {
    title: 'Programming',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 88 },
      { name: 'C++', level: 80 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 92 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Bootstrap', level: 85 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 80 },
    ],
  },
  {
    title: 'Database',
    skills: [{ name: 'MongoDB', level: 82 }],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 88 },
      { name: 'VS Code', level: 95 },
      { name: 'Network Tools', level: 70 },
    ],
  },
  {
    title: 'Concepts',
    skills: [
      { name: 'DSA', level: 85 },
      { name: 'OOP', level: 86 },
      { name: 'DBMS', level: 80 },
      { name: 'Web Development', level: 90 },
    ],
  },
]

export const experience = [
  {
    role: 'Social Media Intern',
    org: 'Codebyt',
    period: 'March 2026 – April 2026',
    points: [
      'Created engaging content for brand social channels',
      'Improved audience reach through targeted strategy',
      'Assisted in planning and executing brand campaigns',
    ],
  },
  {
    role: 'Full Stack Development',
    org: 'Udemy',
    period: 'Nov 2025 – June 2026',
    points: [
      'Completed 100+ hours of structured, hands-on coursework',
      'Built responsive web applications from the ground up',
      'Learned and applied the MERN stack end-to-end',
    ],
  },
  {
    role: 'Social Media Intern',
    org: 'Teens Of God NGO',
    period: 'Aug 2024 – Oct 2025',
    points: [
      'Managed content calendars across platforms',
      'Planned outreach campaigns for community initiatives',
      'Increased engagement through consistent storytelling',
    ],
  },
]

export const projects = [
  {
    id: 'taxease',
    title: 'TaxEase',
    tagline: 'Tax calculation platform reducing manual effort by 70%.',
    description:
      'A responsive tax calculator that streamlines complex tax computations into a fast, guided flow — cutting manual effort by 70% while staying fully accurate.',
    features: [
      'Tax calculator with guided inputs',
      'Fully responsive UI',
      '95+ Lighthouse performance score',
      '40% faster page loads',
      '99% calculation accuracy',
    ],
    tech: ['React', 'JavaScript', 'Bootstrap', 'Chart.js'],
    image: null,
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-primary to-accent',
  },
  {
    id: 'pulsepoint',
    title: 'PulsePoint',
    tagline: 'AI-powered health monitoring dashboard.',
    description:
      'A real-time health monitoring dashboard that visualizes vital metrics, supports authenticated multi-user access, and scales to 100+ concurrent users.',
    features: [
      'Health metrics visualization',
      'Secure authentication',
      'Interactive dashboard',
      'Fully responsive design',
      'User management',
      'Supports 100+ concurrent users',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Bootstrap'],
    image: null,
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-accent to-cyan',
  },
]

export const achievements = [
  { title: 'Solved 200+ coding questions', detail: 'Across DSA platforms — building strong problem-solving fundamentals.' },
  { title: 'Envisage MSIT Delhi — Finalist', detail: 'Finalist among 200+ competing teams.' },
  { title: 'Techno Cultural Fest — Showcase', detail: 'Presented project work to a wide campus audience.' },
  { title: 'Techno Utsav 4.0 — Showcase', detail: 'Selected to showcase innovation at the annual tech fest.' },
  { title: 'T-Hacks 8.0 — Finalist', detail: 'Finalist among 300+ competing teams.' },
]

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
