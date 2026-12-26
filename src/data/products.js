// Verified against the Slotzy and Leftly repositories (December 26, 2026).
// Keep claims here limited to what those repositories document.
export const products = [
  {
    slug: 'slotzy',
    name: 'Slotzy',
    tagline: 'Find a pro, pick a time, you’re booked.',
    status: { label: 'Invite-only pilot', tone: 'blue', note: 'New shops join with a code. Online deposits are built but not switched on for real payments.' },
    summary:
      'Booking for barbers, hair, braids, nails and other appointment businesses. Clients book without an account, and the shop runs its whole day from a phone.',
    highlights: [
      'Step-by-step booking with live open times and a waitlist',
      'Private link to move or cancel, no password needed',
      'Today screen, clients, team, hours and earnings for the shop',
      'Reminder emails and phone alerts',
    ],
    stack: ['JavaScript', 'Node.js', 'Express', 'Supabase Postgres', 'Stripe (test mode)', 'Capacitor', 'Playwright'],
    facts: ['620+ commits since Feb 2026', '300+ automated tests'],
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
    facts: ['420+ commits since June 2026', '44 unit-test files and 53 browser tests'],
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
