export const projects = [
  {
    slug: 'leftly',
    title: 'Leftly — Paycheck Budgeting App',
    description:
      'A local-first budgeting app that plans one paycheck at a time: money in, money out and what is left over. Live on the web, with an Android build being prepared for Google Play.',
    tags: ['React', 'TypeScript', 'Android'],
    status: 'Pre-launch · web app live',
    type: 'Finance',
    featured: true,
    image: { src: '/images/case-studies/leftly/desktop.webp' },
    actions: [{ label: 'View Case Study', type: 'internal', url: '/projects/leftly' }],
  },
  {
    slug: 'slotzy',
    title: 'Slotzy — Booking & Business Platform',
    description:
      'Booking for barbers, hair, nails and other appointment businesses. Clients book without an account, and the shop runs its day from a phone.',
    tags: ['JavaScript', 'Node.js', 'Supabase'],
    status: 'Invite-only pilot',
    type: 'Booking',
    featured: true,
    image: { src: '/images/products/slotzy-today-desktop.webp' },
    actions: [{ label: 'View Case Study', type: 'internal', url: '/projects/slotzy' }],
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
    image: { src: '/images/projects/shopora/cover.webp' },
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
]

export const projectTypes = ['All', ...new Set(projects.map((project) => project.type))]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
