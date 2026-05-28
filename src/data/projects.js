export const projects = [
  {
    slug: 'slotzy',
    title: 'Slotzy',
    description:
      'A one-stop shop for solo barbers and barbershop owners to let customers book appointments seamlessly.',
    tags: ['React', 'Scheduling', 'Booking UX'],
    status: 'Featured Project (In Progress)',
    type: 'Service',
    featured: true,
    image: {
      label: 'Slotzy owner dashboard',
      accent: 'Primary Focus',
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
    title: 'ShopOra',
    description:
      'A full ecommerce clothing shopping experience built around practical storefront and admin workflows.',
    tags: ['React', 'Ecommerce', 'UI/UX'],
    status: 'Featured Project (In Progress)',
    type: 'Ecommerce',
    featured: true,
    image: {
      label: 'ShopOra storefront',
      accent: 'Primary Focus',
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
      'A restaurant website and ordering app concept for delivery and pickup. For now, it remains a website until it is ready to evolve into an app-like experience.',
    tags: ['React', 'Mobile-First', 'Ordering UX'],
    status: 'Coming Soon',
    type: 'Restaurant',
    featured: false,
    image: {
      label: 'QuickBite concept',
      accent: 'In Progress',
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
      'A React and Vite portfolio built to organize professional experience, projects, and career direction in one employer-facing site.',
    tags: ['Portfolio', 'React', 'Design System'],
    status: 'Supporting Project (In Progress)',
    type: 'Portfolio',
    featured: false,
    image: {
      label: 'Portfolio foundation',
      accent: 'In Progress',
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
