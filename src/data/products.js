// Verified against the Slotzy and Leftly repositories (December 2026).
// Keep claims here limited to what those repositories document.
export const products = [
  {
    slug: 'slotzy',
    name: 'Slotzy',
    tagline: 'Online booking for barbershops and appointment-based businesses.',
    status: { label: 'Staging pilot', tone: 'blue', note: 'Invite-only testing with synthetic data. Not publicly launched.' },
    summary:
      'Clients book from a shareable link with no account. Owners and staff run the day from a mobile-friendly dashboard with a calendar, services, team and shop settings.',
    highlights: [
      'No-account client booking, plus a link to cancel or reschedule',
      'Booking window and buffer rules with slot-conflict protection',
      'Owner dashboard, calendar, services, team and shop settings',
      'Per-shop branding and service photos; Android app shell',
    ],
    stack: ['JavaScript', 'Node.js', 'Express', 'Supabase Postgres', 'Netlify', 'Capacitor', 'Playwright'],
    facts: ['440+ commits since Feb 2026', 'Smoke, mobile and staging test suites', 'Active through Dec 2026'],
    link: { label: 'Read the Slotzy case study', to: '/projects/slotzy' },
  },
  {
    slug: 'leftly',
    name: 'Leftly',
    tagline: 'Paycheck-based budgeting that shows what is left before you spend.',
    status: { label: 'Pre-launch', tone: 'mint', note: 'Web app live. An Android 1.0 build is prepared; Google Play submission and closed testing have not started yet.' },
    summary:
      'A local-first budgeting app built around one paycheck at a time. No bank connection and no account required: your budget stays on your device, with JSON and CSV backup.',
    highlights: [
      'Money in, money out and money left over, per pay period',
      'Repeating bills, subscriptions and savings goals',
      'Start-next-paycheck flow, History, undo and backup reminders',
      'Android and iOS shells via Capacitor; Plus tier planned',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'PWA', 'Capacitor', 'Vitest', 'Playwright'],
    facts: ['410+ commits since June 2026', '41 unit-test files', 'Active through Dec 2026'],
    link: { label: 'Read the Leftly case study', to: '/projects/leftly' },
    live: { label: 'Open the live web app', href: 'https://leftly.netlify.app' },
  },
]

export const lifecycle = [
  {
    step: '01',
    title: 'Define',
    text: 'Start from a real customer problem. Write the scope, the non-goals and the success criteria before any code.',
  },
  {
    step: '02',
    title: 'Roadmap',
    text: 'Break work into small numbered assignments with approval gates between phases, so nothing ships by accident.',
  },
  {
    step: '03',
    title: 'Build with AI',
    text: 'AI assistants do much of the code writing under my direction. I set requirements, review every change and make the product calls.',
  },
  {
    step: '04',
    title: 'Test',
    text: 'Unit, end-to-end and phone-sized checks run on every change. Real-device testing before anything is called ready.',
  },
  {
    step: '05',
    title: 'Release',
    text: 'Preview deploys, staged pilots and an explicit go or no-go decision before production.',
  },
]
