// Technologies actually used in Slotzy and Leftly (from their package files and docs).
export const techGroups = [
  {
    id: 'product',
    label: 'Product and delivery',
    blurb: 'How the work is planned, approved and released.',
    items: ['Roadmaps and phased approvals', 'Scoped, numbered assignments', 'QA and UAT planning', 'Pilot testing with trusted users', 'Release gates and go/no-go decisions', 'Runbooks and documentation'],
    usedIn: ['Slotzy', 'Leftly'],
  },
  {
    id: 'frontend',
    label: 'Front end',
    blurb: 'What people see and tap.',
    items: ['React 19', 'TypeScript', 'Vite', 'JavaScript (ES modules)', 'HTML and CSS', 'Tailwind CSS', 'Progressive web apps', 'Responsive, mobile-first design'],
    usedIn: ['Slotzy', 'Leftly', 'This site'],
  },
  {
    id: 'backend',
    label: 'Back end and data',
    blurb: 'Servers, databases and sign-in.',
    items: ['Node.js', 'Express', 'Supabase Postgres', 'JWT authentication', 'Email with nodemailer', 'Stripe (test mode)'],
    usedIn: ['Slotzy', 'Leftly (optional cloud backup)'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    blurb: 'Taking a web app onto phones.',
    items: ['Capacitor 8', 'Android builds', 'Installable PWAs', 'Native haptics and device storage'],
    usedIn: ['Slotzy', 'Leftly'],
  },
  {
    id: 'quality',
    label: 'Quality',
    blurb: 'How changes get checked before release.',
    items: ['Playwright end-to-end tests', 'Vitest unit tests', 'Mobile viewport test suites', 'GitHub Actions workflows', 'Physical-device testing'],
    usedIn: ['Slotzy', 'Leftly'],
  },
  {
    id: 'tools',
    label: 'Workflow and tools',
    blurb: 'Where the work happens.',
    items: ['GitHub pull requests and branches', 'Netlify deploy previews', 'VS Code', 'AI coding assistants', 'Render (API hosting)'],
    usedIn: ['Every project'],
  },
]
