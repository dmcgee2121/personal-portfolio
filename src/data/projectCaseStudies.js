export const projectCaseStudies = {
  shopora: {
    title: 'ShopOra — React Ecommerce Storefront & Admin Dashboard',
    status: 'Deployed portfolio/demo project. Active development and polish ongoing.',
    overview:
      'ShopOra is a standalone ecommerce storefront built with React and Vite. It includes buyer-facing shopping flows, product browsing, cart and checkout behavior, customer account pages, order history, and an admin console for store operations.',
    problem:
      'Many beginner portfolio projects stop at static landing pages. ShopOra was built to practice a more complete ecommerce product with realistic user flows, including browsing, product details, cart behavior, checkout, customer accounts, order history, saved items, and admin management.',
    audience: [
      'Online fashion shoppers',
      'Returning customers managing saved items and order history',
      'Store/admin users managing products, customers, and orders',
      'Portfolio reviewers evaluating ecommerce UX and React structure',
    ],
    role:
      'Self-taught React builder responsible for designing and building the front-end experience, organizing the route structure, creating buyer and admin workflows, modeling product/catalog data, integrating Supabase-aware state handling, and supporting Stripe Checkout behavior through Netlify Functions.',
    tech: [
      'React',
      'Vite',
      'JavaScript / JSX',
      'CSS',
      'React Router',
      'Supabase',
      'Stripe',
      'Netlify',
      'Netlify Functions',
      'localStorage',
      'Playwright dependency/testing path',
    ],
    features: [
      'Storefront homepage with product discovery sections',
      'Department/category browsing for Women, Men, Shoes, Accessories, and Sale',
      'Search results page',
      'Product detail pages with images, product info, trust cues, add-to-cart behavior, and recommendations',
      'Cart with localStorage persistence, quantity controls, remove/clear behavior, subtotal calculation, and stock-aware add-to-cart protection',
      'Checkout flow with form validation, order creation, and Stripe Checkout path',
      'Order confirmation and protected customer order history/detail routes',
      'Customer login/register/account pages',
      'Saved items behavior',
      'Admin dashboard',
      'Admin product management and product editor routes',
      'Admin order and customer management routes',
      'Supabase-aware catalog/auth/order architecture with local demo fallbacks',
      'Netlify Functions for Stripe Checkout session creation and webhook payment status handling',
      'Netlify deployment configuration and SPA redirects',
    ],
    demonstrates: [
      'Ability to build a multi-page React ecommerce app with realistic route architecture',
      'Public, protected customer, and admin-only route organization',
      'Front-end state management using React Context',
      'Cart, saved items, catalog, auth, and order flow thinking',
      'Backend-aware frontend design with Supabase and localStorage fallback behavior',
      'Secure payment architecture using Netlify Functions for Stripe Checkout session creation',
      'Admin workflow thinking for product, order, and customer management',
      'Product thinking around buyer trust, empty states, checkout confidence, and retail UX polish',
      'Larger project organization and iterative stabilization',
    ],
    gallery: [
      {
        title: 'Storefront Home',
        description:
          'Buyer-facing homepage with product discovery sections and retail entry points.',
        image: '/images/projects/shopora/shopora-home.png',
        alt: 'ShopOra homepage with featured retail sections',
      },
      {
        title: 'Product Listing View 1',
        description:
          'Department/category browsing layout for scanning product cards and retail options.',
        image: '/images/projects/shopora/shopora-product-listing-1.png',
        alt: 'ShopOra product listing page with category browsing',
      },
      {
        title: 'Product Listing View 2',
        description:
          'Alternate product listing state showing additional catalog browsing structure.',
        image: '/images/projects/shopora/shopora-product-listing-2.png',
        alt: 'ShopOra alternate product listing view',
      },
      {
        title: 'Checkout Flow',
        description:
          'Checkout progression with form validation, order creation, and Stripe Checkout path.',
        image: '/images/projects/shopora/shopora-checkout.png',
        alt: 'ShopOra checkout page',
      },
      {
        title: 'Admin Dashboard',
        description:
          'Admin console overview for monitoring store operations and management entry points.',
        image: '/images/projects/shopora/shopora-admin-dashboard.png',
        alt: 'ShopOra admin dashboard overview',
      },
      {
        title: 'Admin Product Management',
        description:
          'Back-office product management workflow for catalog maintenance and product editing.',
        image: '/images/projects/shopora/shopora-admin-product-management.png',
        alt: 'ShopOra admin product management screen',
      },
      {
        title: 'Admin Orders',
        description:
          'Admin order management view for tracking purchases and operational follow-up.',
        image: '/images/projects/shopora/shopora-admin-orders.png',
        alt: 'ShopOra admin orders management screen',
      },
      {
        title: 'Admin Customers',
        description:
          'Customer management area for account context, shopper records, and admin review.',
        image: '/images/projects/shopora/shopora-admin-customers.png',
        alt: 'ShopOra admin customer management screen',
      },
      {
        title: 'Product Detail',
        description:
          'Placeholder for product information, trust cues, cart behavior, and recommendations.',
      },
      {
        title: 'Cart',
        description:
          'Placeholder for cart persistence, quantity controls, subtotal calculation, and stock-aware behavior.',
      },
      {
        title: 'Order Confirmation',
        description:
          'Placeholder for the post-checkout order confirmation experience.',
      },
      {
        title: 'Account Dashboard',
        description:
          'Placeholder for customer account, saved items, and order history views.',
      },
      {
        title: 'Mobile Home',
        description:
          'Placeholder for the mobile storefront homepage once that screenshot is ready.',
      },
    ],
    learned: [
      'Larger ecommerce apps require more structure than simple static sites.',
      'Ecommerce state becomes complex quickly because cart, saved items, products, checkout, auth, and orders all interact.',
      'LocalStorage fallback behavior can make demos more resilient while still planning for Supabase-backed persistence.',
      'Netlify Functions help separate secure payment logic from browser-side UI.',
      'Branch-based development, builds, PR review, deployment checks, and smoke testing make larger projects easier to manage.',
    ],
    nextSteps: [
      'Add a stronger project README with screenshots, setup notes, demo instructions, and testing notes',
      'Add focused Playwright smoke tests for homepage load, product detail navigation, cart add/remove, and checkout entry',
      'Improve admin demo data so the dashboard tells a clearer operational story',
      'Add a short video walkthrough for the portfolio case study',
      'Continue accessibility and mobile polish',
      'Clearly label demo-only behavior versus live-backed behavior for reviewers',
    ],
    primaryAction: {
      label: 'Request Demo Access',
      url: '/contact?project=ShopOra',
      type: 'contact',
    },
  },
  quickbite: {
    title: 'QuickBite',
    status: 'Coming Soon',
    overview:
      'QuickBite is a restaurant website and ordering app concept for delivery and pickup orders. It is currently being shaped as a website first, with plans to grow into a more app-like ordering experience later.',
    problem:
      'QuickBite is still in the concept and extraction-request stage, so this portfolio entry stays intentionally brief until a completed project report is available.',
    role:
      'I am keeping this entry scoped to the current concept direction and will expand it after the project report confirms implemented workflows.',
    featureLabel: 'Current direction',
    featureHeading: 'What is planned',
    features: [
      'Restaurant website and ordering app concept for delivery and pickup',
      'Website-first direction before expanding into a fuller app-like ordering experience',
      'Future case study details will be added after a completed QuickBite extraction report is available',
    ],
    nextSteps: [
      'Complete the build/report before expanding the case study',
      'Add verified screenshots and implemented workflow details after the full extraction report is available',
    ],
    primaryAction: {
      label: 'Request Demo Access',
      url: '/contact?project=QuickBite',
      type: 'contact',
    },
  },
  'personal-portfolio': {
    title: 'Personal Portfolio',
    status: 'Supporting Project / In Progress',
    overview:
      'Built with React and Vite to organize my professional experience, project case studies, career direction, and technical growth in one employer-facing site.',
    problem:
      'I needed a clear, professional site that shows my work, learning direction, and contact path in one place without making the portfolio itself more prominent than the anchor projects.',
    role:
      'I designed and built the portfolio structure, content hierarchy, routing, and data-driven case study system to make the site easy for employers to scan quickly.',
    tech: ['React', 'Vite', 'React Router', 'JavaScript', 'CSS'],
    features: [
      'Route-based pages for a cleaner portfolio structure',
      'Data-driven sections for skills, projects, experience, and case studies',
      'Responsive layout with subtle interaction states',
      'Theme toggle, mobile nav, and front-end contact workflow',
    ],
    demonstrates: [
      'Portfolio information architecture for employer review',
      'Reusable data-driven project and case study content',
      'Responsive UI polish across home, project, experience, and contact pages',
    ],
    gallery: [
      {
        title: 'Homepage layout',
        description: 'Screenshots planned: portfolio home page layout.',
      },
      {
        title: 'Project and experience sections',
        description: 'Screenshots planned: project and experience sections.',
      },
      {
        title: 'Mobile presentation',
        description: 'Screenshots planned: mobile presentation.',
      },
    ],
    learned: [
      'How to turn a broad professional background into a focused web narrative.',
      'How route structure and consistent components improve a portfolio experience.',
      'How design tokens and reusable sections help a site stay organized.',
    ],
    nextSteps: [
      'Add polished screenshots of key pages.',
      'Continue refining messaging and employer-facing content flow.',
      'Expand integrations for real contact and workflow tracking later.',
    ],
  },
}

export const projectCaseStudyOrder = [
  { slug: 'slotzy', title: 'Slotzy' },
  { slug: 'shopora', title: 'ShopOra' },
  { slug: 'quickbite', title: 'QuickBite' },
  { slug: 'personal-portfolio', title: 'Personal Portfolio' },
]

export function getProjectCaseStudy(slug) {
  return projectCaseStudies[slug]
}
