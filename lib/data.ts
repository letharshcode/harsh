// Edit this file to update the portfolio content.
export const profile = {
  name: 'Shriharsh Akka',
  firstName: 'Shriharsh',
  lastName: 'Akka',
  initials: 'SA',
  handle: 'letharshcode',
  location: 'Bangalore',
  tagline: 'The Creative Technologist',
  target: 'JEE 2028',
  email: 'letharshcode@gmail.com',
  github: 'https://github.com/letharshcode',
  instagram: 'https://www.instagram.com/harshcensored/',
  instagramHandle: '@harshcensored',
}

export const hero = {
  eyebrow: 'Independent builder · Always curious',
  headline: 'I build to understand.',
  tagline: 'Curiosity, translated into working experiments.',
  description:
    'Exploring software, mathematics and AI. I follow interesting questions, then build small systems to see where they lead.',
}

export const about = {
  paragraph:
    "I'm Shriharsh—a student drawn to how systems work underneath and what I can build on top of them. Mathematics, code, and hands-on experimentation keep me moving, starting with tools built directly around my JEE preparation.",
  curiosity:
    "When something catches my attention—a stubborn problem, an open game world, or an unfamiliar idea—I tend to go deep. I also spend time reading accounts of near-death experiences and questions around consciousness, not as an expert, just someone curious about how much we still don't understand.",
  education: 'Class 12 · Science (PCM) · Preparing for JEE 2028 through a drop-year plan.',
  currentFocus: [
    'Class 12 Science — Physics, Chemistry & Mathematics',
    'Preparing for JEE 2028 through a drop-year plan',
    'Exploring web development, interactive interfaces, and AI APIs',
  ],
}

export const academicHistory = [
  { period: 'Class 09', title: 'School Mathematics Captain' },
  { period: 'Class 10', title: '95.52% overall', detail: '100 marks in Mathematics' },
  { period: 'Now', title: 'Class 12', detail: 'Science · Physics, Chemistry, Mathematics' },
  { period: 'In view', title: 'JEE 2028', detail: 'Preparing through a drop-year plan' },
]

export const subjects = [
  {
    code: 'MAT',
    name: 'Mathematics',
    desc: 'Strongest subject, with a particular focus on calculus.',
    topics: ['Calculus', 'Algebra', 'Coordinate Geo', 'Probability'],
  },
  {
    code: 'PHY',
    name: 'Physics',
    desc: 'Mechanics, electrodynamics, optics, and modern physics.',
    topics: ['Mechanics', 'Electrostatics', 'Optics', 'Modern Physics'],
  },
  {
    code: 'CHE',
    name: 'Chemistry',
    desc: 'Physical, organic, and inorganic chemistry.',
    topics: ['Physical', 'Organic', 'Inorganic', 'Equilibrium'],
  },
]

export type LabStatus = 'Active exploration' | 'Ongoing study' | 'Integrated in work' | 'Open notebook'

export type LabEntry = {
  code: string
  category: string
  title: string
  status: LabStatus
  summary: string
  tags: string[]
  href?: string
  hrefLabel?: string
}

// Add new experiments or explorations here as they take shape.
export const labEntries: LabEntry[] = [
  {
    code: 'L—01',
    category: 'Web development',
    title: 'Interfaces & systems for the browser',
    status: 'Active exploration',
    summary:
      'Building clean, responsive interfaces—from this Next.js portfolio to single-page study tools written in plain HTML, CSS, and JavaScript.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    href: '/projects/jee-tracker/',
    hrefLabel: 'See JEE Tracker',
  },
  {
    code: 'L—02',
    category: 'Software engineering',
    title: 'State, sync & local recovery',
    status: 'Integrated in work',
    summary:
      'Exploring how client-side apps persist state reliably—including Supabase email sync paired with local recovery copies and JSON backup controls in JEE Tracker.',
    tags: ['Supabase', 'Local storage', 'JSON export'],
    href: '/projects/jee-tracker/',
    hrefLabel: 'View architecture',
  },
  {
    code: 'L—03',
    category: 'Artificial intelligence',
    title: 'Practical AI study workflows',
    status: 'Active exploration',
    summary:
      'Testing how language models fit inside focused tools—like optional Gemini-powered weekly analysis and question answering inside JEE Tracker.',
    tags: ['Gemini API', 'AI Insights', 'Prompt design'],
  },
  {
    code: 'L—04',
    category: 'Mathematics',
    title: 'Calculus, structure & problem solving',
    status: 'Ongoing study',
    summary:
      'My strongest academic subject and a lens for thinking about systems—focusing on calculus, algebra, coordinate geometry, and probability.',
    tags: ['Calculus', 'Algebra', 'Probability'],
  },
  {
    code: 'L—05',
    category: 'Interactive experiences',
    title: 'Motion, geometry & tactile UI',
    status: 'Active exploration',
    summary:
      'Experimenting with lightweight SVG geometry, restrained GSAP choreography, keyboard navigation, and interfaces that respect reduced-motion preferences.',
    tags: ['GSAP', 'SVG', 'Accessibility'],
  },
  {
    code: 'L—06',
    category: 'Technical experiments',
    title: 'Questions waiting to be built',
    status: 'Open notebook',
    summary:
      'This slot stays intentionally open for future prototypes as I explore technology, consciousness research, and new ideas—no invented demos, only real builds when they exist.',
    tags: ['Prototypes', 'Notes', 'In view'],
  },
]

export const portfolioStack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP']

export const personalInterests = ['AI', 'Technology', 'Gaming', 'Adventure', 'Exploration']

export const outsideTech = [
  {
    index: '01',
    title: 'Adventure & exploration',
    copy: 'Drawn to unfamiliar places and situations that stretch my sense of scale outside a desk.',
  },
  {
    index: '02',
    title: 'Consciousness & near-death accounts',
    copy: 'I read these with genuine curiosity—not claiming answers, just drawn to how much remains unexplained.',
  },
  {
    index: '03',
    title: 'Technology & unusual ideas',
    copy: 'I enjoy pulling threads on how things actually work and seeing where an unexpected idea leads.',
  },
]

export const games = [
  { name: 'GTA: Vice City' },
  { name: 'Minecraft' },
  { name: 'GTA VI' },
]
