// Central config. Edit values here.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://letharshcode.github.io',
  title: 'Shriharsh Akka — Developer & Curious Builder',
  description:
    'I build to understand. Exploring software, mathematics and AI through small systems and working experiments.',
}

export const github = {
  username: 'letharshcode',
  pinned: ['jee'],
}

export const sections = [
  { id: 'index', code: '00', label: 'Index' },
  { id: 'work', code: '01', label: 'Work' },
  { id: 'lab', code: '02', label: 'Lab' },
  { id: 'about', code: '03', label: 'About' },
  { id: 'contact', code: '04', label: 'Contact' },
] as const
