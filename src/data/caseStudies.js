// Verified against the Slotzy and Leftly repositories (commit history, docs and package files)
// on 2026-12-12. Do not add claims that those repositories do not support.
// Vision and problem statements are drafted from the product docs and are marked for CEO review.

export const caseStudies = {
  slotzy: {
    slug: 'slotzy',
    name: 'Slotzy',
    tone: 'blue',
    tagline: 'Online booking and business management for barbershops and other appointment-based businesses.',
    status: { label: 'Staging pilot', tone: 'blue' },
    statusSummary:
      'Slotzy runs on a hosted staging stack and has been tested by a small, invite-only group of trusted testers with synthetic data. It has not launched publicly, takes no payments and is not on an app store.',
    facts: [
      ['Started', 'Feb 2026'],
      ['Commits', '440+'],
      ['Tests', '9 Playwright spec files'],
      ['Platforms', 'Web, installable PWA, Android shell'],
    ],
    overview:
      'Slotzy lets clients book an appointment from a shareable link or QR code without creating an account. Owners and staff run the day from a mobile-first dashboard with a calendar, services, team and shop settings. It started as a barbershop booking prototype and now supports several kinds of appointment business, including salons, tattoo studios, massage studios and nail salons.',
    problem:
      'Many barbers and small shops still run on texts, calls and manual scheduling. That means back-and-forth messages, double-booking risk, missed appointments and time lost managing the calendar by hand. Slotzy reduces that friction by giving clients a simple booking link while giving owners better operational tools.',
    audience: [
      'Solo barbers and independent pros',
      'Barbershop and salon owners',
      'Staff and team members with their own sign-ins',
      'Clients booking without having to make an account',
    ],
    vision:
      'Make booking as easy as sharing a link, and give small appointment businesses professional tools without forcing their customers to sign up for anything.',
    featureGroups: [
      {
        title: 'For clients',
        items: [
          'Book from a shareable link or QR code, with no account',
          'Numbered steps: choose a pro, a service, a day and time, then your details',
          'Private manage link to view, cancel or reschedule an appointment',
          'My Appointments on the client’s own phone, and calendar export',
          'Shop pages with a photo header, work gallery and About tab; share and save',
          'Per-business accent colors and business types',
        ],
      },
      {
        title: 'For owners and staff',
        items: [
          'Dashboard with today’s agenda and a guided setup checklist',
          'Appointment calendar, walk-ins, Book again and client notes',
          'Services with descriptions and photos',
          'Team management with separate staff sign-ins',
          'Weekly hours, time off, recurring blocks, buffers and a booking window',
          'Email reminders 24 hours and 2 hours before appointments',
          'CSV export, backup tools and self-serve account deletion',
        ],
      },
      {
        title: 'Platform',
        items: [
          'Installable PWA with offline-aware service worker',
          'Android app shell built with Capacitor, with haptic feedback',
          'GitHub Actions workflows that build a test APK and a Play Store bundle (nothing is published yet)',
          'Explore directory with map and location search for opted-in shops',
        ],
      },
    ],
    stack: [
      ['Front end', ['HTML', 'CSS', 'JavaScript (ES modules)', 'FullCalendar', 'PWA service worker']],
      ['Back end', ['Node.js', 'Express', 'JWT auth', 'bcryptjs', 'nodemailer']],
      ['Data and hosting', ['Supabase Postgres', 'Netlify (front end)', 'Render (API)']],
      ['Mobile', ['Capacitor 8', 'Android']],
      ['Quality', ['Playwright smoke, mobile and staging suites', 'GitHub Actions']],
    ],
    gallery: [
      { src: '/images/case-studies/slotzy/shop.webp', title: 'Shop page', text: 'A client’s first view: shop header, business type, opening status and Book / About tabs.' },
      { src: '/images/case-studies/slotzy/booking.webp', title: 'Booking flow', text: 'Numbered steps: choose a pro, a service and a day and time.' },
      { src: '/images/case-studies/slotzy/details.webp', title: 'Client details', text: 'Only a name and a phone or email are needed. No account.' },
      { src: '/images/case-studies/slotzy/confirmed.webp', title: 'Confirmation', text: 'A confirmation with a private link to manage, cancel or reschedule.' },
      { src: '/images/case-studies/slotzy/owner-dashboard.webp', title: 'Owner dashboard', text: 'Today’s agenda, setup checklist and quick stats on the owner’s phone.' },
      { src: '/images/case-studies/slotzy/owner-team.webp', title: 'Team', text: 'Owners manage team members, services and hours from one screen.' },
      { src: '/images/case-studies/slotzy/owner-settings.webp', title: 'Business profile', text: 'Shop details, booking link and QR code, policies and branding.' },
    ],
    gallerySource: 'Captured from Slotzy’s built-in demo mode with sample data.',
    milestones: [
      { date: 'Feb 2026', title: 'First commits', text: 'Started as a barbershop booking prototype.' },
      { date: 'Jun 2026', title: 'Pilot baseline', text: 'Audit, smoke tests and server hardening for pilot readiness.' },
      { date: 'Sep 27, 2026', title: 'Hosted staging stack', text: 'Netlify, Render and Supabase Postgres connected, with guarded end-to-end staging tests.' },
      { date: 'Oct 2–4, 2026', title: 'Closed pilot cleared', text: 'Secure private manage links; staging checks passed 3 of 3 and a tiny trusted pilot was cleared to begin.' },
      { date: 'Oct 7–18, 2026', title: 'Booking integrity', text: 'Atomic booking creation, rate limits and secure customer rescheduling.' },
      { date: 'Nov 16–21, 2026', title: 'Big product push', text: 'Email reminders, redesigned owner and client screens, work photos, shop pages, Explore with map and favorites, and an Android app shell.' },
      { date: 'Nov 22–28, 2026', title: 'Teams and hardening', text: 'Team management, booking-window and buffer rules, a security pass and native-feel polish.' },
      { date: 'Dec 2, 2026', title: 'Release pipeline', text: 'A workflow that builds a Play Store bundle on demand. Nothing has been published.' },
    ],
    roadmap: {
      done: ['Hosted staging foundation', 'Mobile pilot polish', 'Secure customer manage links', 'Trusted-tester pilot on staging'],
      current: ['Product and brand polish', 'Closed-pilot feedback and hardening'],
      next: ['Play Store packaging preparation', 'Production launch planning (a separate approval gate)'],
      note: 'Roadmap phases follow the project’s own readiness documents. Production launch and app-store release have not been approved.',
    },
    challenges: [
      {
        title: 'Two people, one slot',
        problem: 'Two clients can choose the same time at the same moment, and buffers, time off and cancellations all interact.',
        solution: 'Booking creation is atomic in Postgres, lost races are logged as conflicts, and the booking window and per-barber buffers are enforced on the server and reflected in the times a client can see.',
      },
      {
        title: 'Access without accounts',
        problem: 'Clients should be able to cancel or reschedule without signing up, but links can’t be guessable or leak other people’s data.',
        solution: 'Private manage links use opaque tokens. Cancellation and rescheduling go through hardened server paths, with recovery for lost links.',
      },
      {
        title: 'From local prototype to a hosted stack',
        problem: 'The prototype stored data in a JSON file. Moving to a real database without breaking behavior was risky.',
        solution: 'A storage boundary with contract tests let Postgres replace the file store. Staging end-to-end tests refuse to run against anything that isn’t staging.',
      },
      {
        title: 'Protecting public endpoints on small infrastructure',
        problem: 'A public booking page invites abuse, and the free-tier API host sleeps when idle.',
        solution: 'Rate limits including a shared limiter that fails closed, request-size limits and a security pass. The booking page tells clients when the server is waking up.',
      },
      {
        title: 'Time zones',
        problem: 'Booking windows and reminders must follow the shop’s clock, not the visitor’s.',
        solution: 'The booking window is counted in calendar days in the barber’s time zone, and reminder emails use the shop’s time zone.',
      },
    ],
    highlight: {
      eyebrow: 'Discovery',
      title: 'Explore: a directory of local shops.',
      text: 'Shops can opt in to be listed and add a map location. Clients then use an Explore page to find them with “Near me” or a city or ZIP search, switch between list and map views, and save favorites with a heart. Saved shops are collected under a Saved filter and on the client’s profile. Explore needs the live API, so it is not part of the demo-mode walkthrough below.',
    },
    video: {
      mp4: '/video/slotzy-walkthrough.mp4',
      webm: '/video/slotzy-walkthrough.webm',
      poster: '/video/slotzy-walkthrough-poster.webp',
      caption:
        'A 40-second walkthrough recorded in demo mode with sample data: a client books an appointment, then the owner’s dashboard and team screens. No narration.',
    },
    demoNote:
      'Slotzy is in a closed pilot, so there is no public live demo. The walkthrough above is the best way to see it.',
  },

  leftly: {
    slug: 'leftly',
    name: 'Leftly',
    tone: 'mint',
    tagline: 'Paycheck-based budgeting that shows what is left before you spend.',
    status: { label: 'Pre-launch', tone: 'mint' },
    statusSummary:
      'The web app is live. An Android 1.0.0 build exists and has passed testing on a physical Samsung phone. Google Play submission and the required closed test have not started yet.',
    facts: [
      ['Started', 'Jun 2026'],
      ['Commits', '410+'],
      ['Tests', '41 unit-test files, 47 browser tests'],
      ['Platforms', 'Web, installable PWA, Android'],
    ],
    overview:
      'Leftly plans one paycheck at a time. You set up a pay period, add bills and spending, and Leftly shows money in, money out and what is left over. It is local-first: no bank connection and no account are needed, and your budget stays on your device with JSON and CSV export for backup.',
    problem:
      'Paychecks arrive on a schedule, yet many budgeting tools are organized around calendar months or need a linked bank account. Leftly starts from the paycheck and answers one question: what is safe to spend until the next one?',
    audience: [
      'People who think in paychecks rather than months',
      'Anyone who prefers not to connect a bank account',
      'Android users, plus anyone who wants the free web app',
    ],
    vision:
      'A calm, private budgeting tool that is simple enough to use every payday, free for everyday budgeting, with one optional paid tier for planning features.',
    featureGroups: [
      {
        title: 'Everyday budgeting (free)',
        items: [
          'Overview paycheck sheet: Money in, Money out and Money left over',
          'Money Out list for bills, spending and subscription renewals, with tick-to-pay',
          'Repeating items for recurring bills, applied to each pay period',
          'Guided “start next paycheck” steps, one small step at a time',
          'History of finished pay periods, plus subscriptions, savings goals and accounts',
          'Undo instead of repeated confirmation dialogs',
        ],
      },
      {
        title: 'Data safety',
        items: [
          'Local-first storage with a durable copy on Android',
          'JSON backup and restore, CSV export and backup reminders',
          'Emergency backup that keeps a verbatim raw copy and flags damaged data',
          'Save-failure banner and an error boundary',
        ],
      },
      {
        title: 'Built, planned as Leftly Plus',
        items: [
          'Forecast and paycheck planner, planning horizon and 4-week cash flow',
          'Trends and habits, debt payoff and bank CSV import',
          'Gating exists in code but is switched off; nothing is locked today',
        ],
      },
    ],
    stack: [
      ['Front end', ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS']],
      ['App shell', ['PWA with Workbox', 'Capacitor 8', 'Android', 'iOS project (not released)']],
      ['Optional backend', ['Supabase (cloud backup, hidden in 1.0)']],
      ['Quality', ['Vitest', 'Playwright', 'GitHub Actions']],
      ['Hosting', ['Netlify']],
    ],
    gallery: [
      { src: '/images/case-studies/leftly/overview.webp', title: 'Overview', text: 'The paycheck sheet: money left over, money in and every bill with its due or paid date.' },
      { src: '/images/case-studies/leftly/money-out.webp', title: 'Money Out', text: 'One list for bills, spending and subscriptions, with quick-add buttons and search.' },
      { src: '/images/case-studies/leftly/plans.webp', title: 'Plans', text: 'A look ahead at upcoming pay periods and cash flow.' },
      { src: '/images/case-studies/leftly/repeating-items.webp', title: 'Repeating items', text: 'Save recurring bills once and apply them to any pay period.' },
      { src: '/images/case-studies/leftly/data-backup.webp', title: 'Data and backup', text: 'Your data stays on your device. Back up and restore it yourself.' },
    ],
    gallerySource: 'Captured from the current build using Leftly’s demo data. No real financial information.',
    milestones: [
      { date: 'Jun 11, 2026', title: 'Project starts', text: 'React and Vite app shell with grouped category budgeting.' },
      { date: 'Jun 14, 2026', title: 'Mobile MVP', text: 'Bottom navigation, bill plan, due-soon and spending snapshot.' },
      { date: 'Jun 24–29, 2026', title: 'App readiness', text: 'PWA install, backup reminders and an optional cloud-backup shell.' },
      { date: 'Jul 2026', title: 'First-run and planning', text: 'Landing screen, bill payment tracking, category targets and an installable offline app.' },
      { date: 'Sep 2026', title: 'Reliability and Android', text: 'Planning horizon, backup recovery safety and Android release signing.' },
      { date: 'Nov 20–22, 2026', title: 'Version 1.0.0', text: 'Roadmap approved, cloud backup hidden for launch, and the Android build passed testing on a physical Samsung phone.' },
      { date: 'Nov 30, 2026', title: 'Simplify pass', text: 'Compact lists, slide-up forms and Undo, plus refreshed store screenshots.' },
      { date: 'Dec 2026', title: 'Redesign and Plus foundation', text: 'Overview reads like a paycheck sheet, a single Money Out list, step-by-step next paycheck, stronger data safety, and the Plus entitlement foundation.' },
    ],
    roadmap: {
      done: ['Polish, data safety and simplify phases', 'Version 1.0.0 Android build', 'Physical-device test pass'],
      current: ['Preparing the free Google Play launch: store listing, forms and assets'],
      next: [
        'Closed test on Google Play (12+ testers for 14 days, a Google requirement)',
        'Production release 1.0',
        'Leftly Plus: a one-time Android purchase',
        'Bill due reminders and themes',
      ],
      note: 'Phases follow the project’s approved roadmap. Pricing and Plus features are plans, not shipped features.',
    },
    challenges: [
      {
        title: 'Data safety without a server',
        problem: 'With everything stored on the device, one bad save or a cleared browser could cost someone their budget.',
        solution: 'Durable phone storage on Android, backup reminders, an emergency backup that keeps a raw copy, per-key save-failure tracking with a visible banner, and tested restore rollback.',
      },
      {
        title: 'Money math that has to be right',
        problem: 'A bill paid from set-aside money must not be counted twice, and dates must never drift by a timezone.',
        solution: 'Dedicated math-audit and date-only tests, and a frozen clock in time-sensitive tests so they can’t flake.',
      },
      {
        title: 'Simple enough to use every payday',
        problem: 'Early versions had too many screens, repeated text and confirmation dialogs.',
        solution: 'A dedicated simplify phase: compact rows, slide-up panels, Undo, a tidier tab bar and a clearer name, Repeating items instead of Bill Plan.',
      },
      {
        title: 'Charging without holding data hostage',
        problem: 'A paid tier must not lock people out of their own information.',
        solution: 'Gating hides only creation and look-ahead features. Existing data stays readable and exportable, and the entitlement is never stored in backups.',
      },
      {
        title: 'One codebase, web and Android',
        problem: 'Phones differ in storage, back button and screen size, and long names can break layouts.',
        solution: 'Capacitor wraps the same React app, with native-specific build modes, Android backup exclusions and fixes for overflow on small screens.',
      },
    ],
    video: {
      mp4: '/video/leftly-walkthrough.mp4',
      webm: '/video/leftly-walkthrough.webm',
      poster: '/video/leftly-walkthrough-poster.webp',
      caption:
        'A 41-second silent walkthrough recorded with Leftly’s built-in demo data: Overview, marking a bill paid, adding an expense, plans, and repeating items.',
    },
    demoNote: 'All numbers are sample data. The live web app is linked below if you want to try it yourself.',
    live: {
      href: 'https://leftly.netlify.app',
      label: 'Open the live web app',
      tip: 'Tip: in the app, open More, then Data and backup, then Load demo data to explore with sample numbers.',
    },
    desktopImage: { src: '/images/case-studies/leftly/desktop.webp', alt: 'Leftly overview on a desktop browser, using demo data', url: 'leftly.netlify.app' },
  },
}
