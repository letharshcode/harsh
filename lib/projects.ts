// Add a project by appending an object. Every field except the first block is optional;
// empty fields are simply not rendered on the case-study page.
export type Project = {
  slug: string
  code: string
  name: string
  status: string
  desc: string
  live?: string
  repo?: string
  stack: string[]
  problem?: string
  contribution?: string
  details: string[]
  lessons: string[]
  image?: string
}

export const projects: Project[] = [
  {
    slug: 'jee-tracker',
    code: 'WIP',
    name: 'JEE Tracker',
    status: 'In development',
    desc: 'A tracker for JEE preparation progress, built for my own prep.',
    repo: 'https://github.com/letharshcode/jee',
    stack: [],
    problem: 'JEE preparation spreads across three subjects and hundreds of topics. I wanted one place to see what I have covered and what I have not.',
    contribution: 'Designed and built by me, for my own use.',
    details: [],
    lessons: [],
  },
  {
    slug: 'canon-event',
    code: 'LIVE',
    name: 'Canon Event',
    status: 'Live',
    desc: 'A live web project built and deployed on Vercel.',
    live: 'https://canonevent.vercel.app',
    stack: ['Vercel'],
    contribution: 'Built and deployed by me.',
    details: [],
    lessons: [],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
