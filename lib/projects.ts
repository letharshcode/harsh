// Keep project content in this file so new case studies can be added without
// changing the project index or the statically generated route structure.
export type ProjectFeature = {
  title: string
  detail: string
  note?: string
}

export type ProjectFeatureGroup = {
  title: string
  features: ProjectFeature[]
}

export type ProjectQuestion = {
  question: string
  answer: string
}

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
  featureGroups?: ProjectFeatureGroup[]
  integrations?: ProjectFeature[]
  developmentNote?: string
  flow?: string[]
  faq?: ProjectQuestion[]
}

export const projects: Project[] = [
  {
    slug: 'jee-tracker',
    code: '01',
    name: 'JEE Tracker',
    status: 'Completed',
    desc: 'A tracker for JEE preparation progress, built for my own preparation.',
    repo: 'https://github.com/letharshcode/jee',
    stack: ['HTML', 'CSS', 'JavaScript'],
    problem: 'I wanted one place to organize and review my own JEE preparation.',
    contribution: 'Built and iterated on the tracker for personal JEE preparation.',
    details: [],
    lessons: [],
    featureGroups: [
      {
        title: 'Plan & study',
        features: [
          { title: 'Study clock', detail: 'Timed focus sessions, daily goals, and tracked study time by subject.' },
          { title: 'Syllabus & QCTs', detail: 'Chapter progress across theory, analysis, PYQs, and revision, plus Quizrr chapter-test tracking.' },
          { title: 'Tests & comparison', detail: 'A scheduled JEE Main and Advanced test plan, result entry, score analysis, and comparison views.' },
          { title: 'Practice log', detail: 'Record practice by subject and chapter, including questions attempted and accuracy.' },
        ],
      },
      {
        title: 'Organise & review',
        features: [
          { title: 'To-do & backlog', detail: 'Keep tasks and unfinished work in separate lists, with completion and priority controls.' },
          { title: 'Mistake log', detail: 'Record why marks were lost, add notes and a correction, and mark mistakes as revised.' },
          { title: 'Statistics & sleep', detail: 'Review recent study, practice, test and sleep records through the Stats and Sleep views.' },
        ],
      },
      {
        title: 'Study areas',
        features: [
          { title: 'JEE, II PUC & Overall', detail: 'The source includes a JEE area, an II PUC area, and an Overall view.' },
        ],
      },
      {
        title: 'AI tools',
        features: [
          { title: 'AI Insights', detail: 'Generate a weekly preparation analysis and plan from tracker data.', note: 'Gemini API setup is required.' },
          { title: 'Harsh AI mentor', detail: 'Ask JEE questions with a study assistant that can use a summary of tracker data.', note: 'Gemini API setup is required; the source says a summary is sent to Google when asking.' },
        ],
      },
    ],
    integrations: [
      { title: 'Supabase', detail: 'The current source includes email account flows and account-backed state syncing.' },
      { title: 'Quizrr', detail: 'Syllabus QCT links open the related external Quizrr test page.' },
      { title: 'Google Gemini', detail: 'AI Insights and Harsh AI use Gemini when an API key is configured.' },
    ],
    developmentNote:
      'The current repository is a single-page app in index.html, with its interface styles and JavaScript in that file. Its README describes an earlier local-only version; this case study follows the current source. The app itself still uses the title JEE 2027, while my profile says I am preparing for JEE 2028, so the preview keeps the app label as it appears in its source. The sign-in, sync, and AI service connections are present in code but have not been live-tested here.',
    flow: [
      'The source includes email sign-in and account creation through Supabase.',
      'Use the JEE views to record study sessions, syllabus progress, test results, practice, tasks, mistakes, and sleep.',
      'The app saves account state through Supabase and keeps a local recovery copy for unsynced changes.',
      'Configure Gemini in the app to use AI Insights or ask Harsh AI questions.',
    ],
    faq: [
      {
        question: 'What is JEE Tracker?',
        answer: 'A study tracker I built for my own JEE preparation. The current source groups its tools into planning, studying, review, and optional AI views.',
      },
      {
        question: 'How does the syllabus tracker work?',
        answer: 'Chapters are organised by subject. The source tracks theory, analysis, PYQs, and revision separately, and lets you mark Quizrr chapter tests (QCTs).',
      },
      {
        question: 'Which tests are included?',
        answer: 'The test planner defines JEE Main part and full tests (QPT and QFT) and JEE Advanced part and full tests (QAPT and QAFT). The source includes result entry and analysis views.',
      },
      {
        question: 'Where is tracker data saved?',
        answer: 'The current source syncs account state through Supabase and keeps a local recovery copy for unsynced changes. The live sign-in and sync service have not been independently tested as part of this portfolio update.',
      },
      {
        question: 'Do the AI tools work without setup?',
        answer: 'The source includes AI Insights and Harsh AI, which use Gemini. The app requires a Gemini API key for these features; the source says only a summary of tracker stats is sent to Google when asking a question.',
      },
      {
        question: 'Can I back up my data?',
        answer: 'The source includes JSON export and import controls in the settings flow.',
      },
    ],
  },
]

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)
