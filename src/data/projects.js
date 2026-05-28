export const projects = [
  {
    slug: 'slotzy',
    title: 'Slotzy — Barber Booking Prototype',
    description:
      'A Booksy/Square-style appointment booking prototype for barbershops, pairing public client booking with owner and barber operational tools.',
    tags: ['Vanilla JavaScript', 'Node.js', 'Scheduling UX'],
    status: 'Prototype / Pilot-ready build in progress',
    type: 'Booking',
    featured: true,
    image: {
      label: 'Public booking and shop operations',
      accent: 'Anchor Project',
    },
    actions: [
      {
        label: 'View Case Study',
        type: 'internal',
        url: '/projects/slotzy',
      },
      {
        label: 'Request Demo Access',
        type: 'contact',
        url: '/contact?project=Slotzy',
      },
    ],
  },
  {
    slug: 'shopora',
    title: 'ShopOra — React Ecommerce Storefront & Admin Dashboard',
    description:
      'A standalone ecommerce storefront with buyer shopping flows, customer account pages, order history, and an admin console for store operations.',
    tags: ['React', 'Vite', 'Ecommerce UX'],
    status: 'Deployed portfolio/demo project. Active development and polish ongoing.',
    type: 'Ecommerce',
    featured: true,
    image: {
      label: 'Storefront and admin workflows',
      accent: 'Anchor Project',
    },
    actions: [
      {
        label: 'View Case Study',
        type: 'internal',
        url: '/projects/shopora',
      },
      {
        label: 'Request Demo Access',
        type: 'contact',
        url: '/contact?project=ShopOra',
      },
    ],
  },
  {
    slug: 'quickbite',
    title: 'QuickBite',
    description:
      'QuickBite is a restaurant website and ordering app concept for delivery and pickup orders. It is currently being shaped as a website first, with plans to grow into a more app-like ordering experience later.',
    tags: ['Restaurant Concept', 'Ordering UX', 'Website First'],
    status: 'Coming Soon',
    type: 'Restaurant',
    featured: false,
    image: {
      label: 'QuickBite concept',
      accent: 'Coming Soon',
    },
    actions: [
      {
        label: 'View Case Study',
        type: 'internal',
        url: '/projects/quickbite',
      },
      {
        label: 'Request Demo Access',
        type: 'contact',
        url: '/contact?project=QuickBite',
      },
    ],
  },
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    description:
      'A supporting React and Vite site system built to organize professional experience, project case studies, and employer-facing contact paths.',
    tags: ['Portfolio System', 'React', 'Vite'],
    status: 'Supporting Project / In Progress',
    type: 'Portfolio',
    featured: false,
    image: {
      label: 'Portfolio case study system',
      accent: 'Supporting Project',
    },
    actions: [
      {
        label: 'View Case Study',
        type: 'internal',
        url: '/projects/personal-portfolio',
      },
    ],
  },
]

export const projectTypes = ['All', ...new Set(projects.map((project) => project.type))]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
