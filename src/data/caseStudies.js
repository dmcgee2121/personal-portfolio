// Verified against the Slotzy and Leftly repositories (commit history, docs and package files)
// on 2026-12-26 (Slotzy through PR #126, Leftly through PR #163). Do not add claims that those repositories do not support.
// Vision and problem statements are drafted from the product docs and are marked for CEO review.

export const caseStudies = {
  slotzy: {
    slug: 'slotzy',
    name: 'Slotzy',
    tone: 'blue',
    tagline: 'Find a pro, pick a time, you’re booked. And a full day-runner for the shop.',
    status: { label: 'Invite-only pilot', tone: 'blue' },
    statusSummary:
      'Slotzy is in an invite-only pilot: new shops join with a code. Online deposits are built and working in Stripe’s test mode, but they are not switched on for real payments.',
    facts: [
      ['Started', 'Feb 2026'],
      ['Commits', '620+'],
      ['Automated tests', '300+ across server and phone screens'],
      ['Platforms', 'Web, installable web app, Android build'],
    ],
    overview:
      'Clients find a shop, choose a pro, a service and a time, and they’re booked, with no account needed. Owners and staff run the day from their phone: who’s next, walk-ins, hours, clients, team and earnings. It started as a barbershop booking prototype and now fits eight kinds of business, including hair, braids, nails, tattoo, massage, fitness and pet care.',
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
    recent: {
      title: 'December was a big month.',
      items: [
        { title: 'A new home page', text: 'Search by city, browse eight kinds of business, and see who is open soonest. Returning clients see their next visit first.' },
        { title: 'Booking, one step at a time', text: 'Pro, service, day, time, details, review. “Anyone available” finds whoever on the team is free.' },
        { title: 'An app-style day for pros', text: 'A Today screen with the next client, walk-ins, one-tap time blocking, repeat visits and the week ahead.' },
        { title: 'Emails that do the follow-up', text: 'Branded confirmations and reminders, review requests, a rebooking nudge and a Monday summary for owners.' },
        { title: 'A waitlist for full days', text: 'Clients can join when a day is full and get an email when a time may have opened.' },
        { title: 'Deposits through Stripe', text: 'Paying, refunds and moved visits all work in test mode. Real payments are not switched on.' },
      ],
    },
    featureGroups: [
      {
        title: 'For clients',
        items: [
          'Search by city, map or kind of business, and save favorite shops',
          'Book from a shareable link or QR code, with no account',
          'Service add-ons, and “anyone available” for team shops',
          'Private link to move or cancel a visit',
          'Optional sign-in with an emailed code, so saved shops and visits follow you',
          'Waitlist when a day is full, plus reviews after a visit',
        ],
      },
      {
        title: 'For owners and staff',
        items: [
          'Today screen, calendar, walk-ins and repeat appointments',
          'Services with photos, add-ons and lengths in hours and minutes',
          'Team members with their own sign-ins, services and hours',
          'Clients list with history, and earnings by service and person',
          'Phone alerts for new, moved and cancelled bookings, with quiet hours',
          'Reminder, review, rebooking and weekly summary emails',
        ],
      },
      {
        title: 'Platform',
        items: [
          'Installable web app that copes with a weak connection',
          'Android app built with Capacitor, with vibration and phone alerts',
          'Separate test server and database for previews, so test bookings never reach real shops',
          'Weekly database backup',
          'Stripe deposits, in test mode',
        ],
      },
    ],
    stack: [
      ['Front end', ['HTML', 'CSS', 'JavaScript (ES modules)', 'PWA service worker']],
      ['Back end', ['Node.js', 'Express', 'JWT auth', 'Email reminders', 'Stripe (test mode)', 'Firebase phone alerts']],
      ['Data and hosting', ['Supabase Postgres', 'Netlify (front end)', 'Render (API)']],
      ['Mobile', ['Capacitor 8', 'Android']],
      ['Quality', ['Playwright smoke, mobile and staging suites', 'GitHub Actions']],
    ],
    gallery: [
      { src: '/images/case-studies/slotzy/find-a-pro.webp', title: 'Home', text: 'Search by city, or start from the kind of business you need.' },
      { src: '/images/case-studies/slotzy/explore.webp', title: 'Explore', text: 'Browse shops as a list or on a map, and save the ones you like.' },
      { src: '/images/case-studies/slotzy/shop-page.webp', title: 'Shop page', text: 'Who they are, whether they’re open, and the next free time.' },
      { src: '/images/case-studies/slotzy/pick-a-day.webp', title: 'Pick a day', text: 'Colors show which days are open, filling up or nearly full.' },
      { src: '/images/case-studies/slotzy/pick-a-time.webp', title: 'Pick a time', text: 'Only times that really are free for that pro and service.' },
      { src: '/images/case-studies/slotzy/review.webp', title: 'Review', text: 'Everything on one screen before you confirm.' },
      { src: '/images/case-studies/slotzy/booked.webp', title: 'Booked', text: 'A confirmation, a calendar button and a private link to make changes.' },
      { src: '/images/case-studies/slotzy/pro-today.webp', title: 'The shop’s day', text: 'The next client, quick actions and the week ahead.' },
      { src: '/images/case-studies/slotzy/pro-clients.webp', title: 'Clients', text: 'Everyone who has booked, with their visits.' },
      { src: '/images/case-studies/slotzy/pro-earnings.webp', title: 'Earnings', text: 'What’s been earned and what’s booked ahead.' },
      { src: '/images/case-studies/slotzy/pro-team.webp', title: 'Team', text: 'Each person has their own sign-in, services and hours.' },
      { src: '/images/case-studies/slotzy/pro-hours.webp', title: 'Hours', text: 'Weekly hours, days off and gaps between visits.' },
    ],
    gallerySource: 'Captured from the current build on December 26, 2026, with sample shops and clients.',
    milestones: [
      { date: 'Feb 2026', title: 'First commits', text: 'Started as a barbershop booking prototype.' },
      { date: 'Jun 2026', title: 'Pilot baseline', text: 'Audit, smoke tests and server hardening for pilot readiness.' },
      { date: 'Sep 27, 2026', title: 'Hosted staging stack', text: 'Netlify, Render and Supabase Postgres connected, with guarded end-to-end staging tests.' },
      { date: 'Oct 2–4, 2026', title: 'Closed pilot cleared', text: 'Secure private manage links; staging checks passed 3 of 3 and a tiny trusted pilot was cleared to begin.' },
      { date: 'Oct 7–18, 2026', title: 'Booking integrity', text: 'Atomic booking creation, rate limits and secure customer rescheduling.' },
      { date: 'Nov 16–21, 2026', title: 'Big product push', text: 'Email reminders, redesigned owner and client screens, work photos, shop pages, Explore with map and favorites, and an Android app shell.' },
      { date: 'Nov 22–28, 2026', title: 'Teams and hardening', text: 'Team management, booking-window and buffer rules, a security pass and native-feel polish.' },
      { date: 'Dec 2, 2026', title: 'Release pipeline', text: 'A workflow that builds a Play Store bundle on demand.' },
      { date: 'Dec 15–19, 2026', title: 'Client accounts and email', text: 'Optional sign-in, waitlist, reminders, review requests and a weekly summary for owners.' },
      { date: 'Dec 20–22, 2026', title: 'App-style screens', text: 'Invite-only shop sign-up, phone alerts, step-by-step booking, add-ons and repeat visits.' },
      { date: 'Dec 23–25, 2026', title: 'Deposits and a new home', text: 'Stripe deposits in test mode, and a redesigned home page.' },
    ],
    roadmap: {
      done: ['Hosted app and database', 'Trusted-tester pilot', 'Client accounts, waitlist and emails', 'App-style redesign for clients and pros'],
      current: ['Invite-only pilot with new shops joining by code', 'Polish from pilot feedback'],
      next: ['Turn on real deposits', 'Google Play release', 'Wider launch after the pilot (a separate go or no-go decision)'],
      note: 'Items under Next are plans, not shipped features.',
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
        title: 'Taking a deposit without losing the slot',
        problem: 'A client can pay late, walk away or cancel, and someone else may want the same time.',
        solution: 'The time is held for 31 minutes while the client pays on Stripe’s page. Nothing is booked until the deposit clears, and a payment that arrives too late is refunded if the time is gone.',
      },
      {
        title: 'Time zones',
        problem: 'Booking windows and reminders must follow the shop’s clock, not the visitor’s.',
        solution: 'The booking window is counted in calendar days in the barber’s time zone, and reminder emails use the shop’s time zone.',
      },
    ],
    video: {
      mp4: '/video/slotzy-booking-tour.mp4',
      webm: '/video/slotzy-booking-tour.webm',
      poster: '/video/slotzy-booking-tour-poster.webp',
      caption:
        'A 33-second silent walkthrough of the current app with sample data: a client books an appointment, then the owner’s day, clients, earnings and team.',
    },
    demoNote:
      'Slotzy is in an invite-only pilot. This video and the mini version above are the best ways to see it.',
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
      ['Commits', '420+'],
      ['Automated tests', '44 unit-test files, 53 browser tests'],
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
    recent: {
      title: 'Clearer, calmer, easier to use.',
      items: [
        { title: 'Reads like a paycheck', text: 'The Overview is now one sheet: money in, money out and what’s left over.' },
        { title: 'One Money Out list', text: 'Bills, spending and subscriptions in one place. Tick a bill when it’s paid.' },
        { title: 'Next paycheck, step by step', text: 'Starting a new pay period is a short guided flow instead of one long form.' },
        { title: 'Made for more people', text: 'An accessibility pass for contrast, tap sizes, keypads and screen readers, with tests that keep it that way.' },
      ],
    },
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
      { date: 'Dec 11–12, 2026', title: 'Accessibility pass', text: 'Stronger contrast, bigger tap targets, proper keypads and screen-reader labels, checked by automated tests.' },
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
