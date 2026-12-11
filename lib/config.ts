// Central config. Edit values here.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://letharshcode.github.io',
  title: 'Shriharsh Akka | Student developer, JEE aspirant',
  description:
    'Shriharsh Akka is a Class 12 student preparing for JEE and building software on the side. Projects, academics and what he is working on now.',
}

export const github = {
  username: 'letharshcode',
  pinned: ['jee'],
}

export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'exploring', label: 'Exploring' },
  { id: 'contact', label: 'Contact' },
]

export const now = [
  { label: 'Preparing for', text: 'JEE Main and Advanced, with daily problem practice in maths and physics.' },
  { label: 'Building', text: 'JEE Tracker, a tool to track my own preparation progress.' },
  { label: 'Exploring', text: 'Web development, one small deployed project at a time.' },
  { label: 'Improving', text: 'Consistency. Showing up every day matters more than any single good day.' },
]
