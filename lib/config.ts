// Central config. Edit values here.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://letharshcode.github.io',
  title: 'Shriharsh Akka — The Creative Technologist',
  description:
    'Curiosity across software, mathematics, AI, and interactive experiences. Building as I learn.',
}

export const github = {
  username: 'letharshcode',
  pinned: ['jee'],
}

export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Technical universe' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond', label: 'Beyond the screen' },
  { id: 'contact', label: 'Contact' },
]
