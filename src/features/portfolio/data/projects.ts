import type { Project, ProjectCategory } from '@/features/portfolio/types';

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'mobile', label: 'Mobile Applications' },
  { id: 'web', label: 'Web Applications' },
  { id: 'backend', label: 'Backend Systems' },
  { id: 'fullstack', label: 'Full-Stack Applications' },
];

export const categoryLabel = (id: ProjectCategory) =>
  projectCategories.find((c) => c.id === id)?.label ?? id;

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS
 *  ✏️ These entries were written from your brief. Before publishing,
 *  check every feature/tech line against what is actually implemented,
 *  and add `links.github` / `links.live` (buttons hide when empty).
 *
 *  Screenshots: drop an image into /public/images/projects/ and set
 *  `image: "/images/projects/<file>.png"` — it replaces the mockup.
 * ─────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    slug: 'tekzar',
    title: 'Tekzar',
    category: 'mobile',
    summary:
      'A Flutter e-commerce app for agriculture — farming tools, machinery spares and farm inputs, ordered in a few taps.',
    description:
      'Tekzar is a one-stop marketplace for quality agricultural products and modern farming solutions, live on Google Play. I built the Flutter app end to end using a feature-first Clean Architecture, with BLoC for state management and Dio for networking, to keep the codebase modular and the app smooth and fast.',
    tech: ['Flutter', 'Dart', 'BLoC', 'Dio', 'Clean Architecture', 'REST API'],
    features: [
      'Browse products by category — farming tools, machinery spares and more',
      'Product search with sorting on listing screens',
      'Favourites to save products for later',
      'Cart with add-to-cart and buy-now flows',
      'Order review with price summary and delivery address management',
      'Feature-first Clean Architecture with BLoC state management',
      'Dio networking layer for REST API integration',
    ],
    role: 'Sole Flutter developer — built the whole app from start to Play Store release.',
    image: '/images/projects/tekzar.jpg',
    preview: 'phone-shop',
    accent: ['#1E2A5A', '#F07F2D'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.tekzar.tekzar',
    },
    featured: true,
    caseStudy: {
      challenge:
        'Farmers need a single, reliable place to find agricultural tools and inputs — and the app has to stay smooth on everyday Android phones.',
      approach:
        'Organise the code feature-first with Clean Architecture layers, drive every screen with BLoC, and centralise networking in Dio, so features stay independent and the UI stays responsive.',
    },
  },
  {
    slug: 'four-plus',
    title: 'Four Plus',
    category: 'mobile',
    summary:
      'A Flutter agri-commerce app where farmers, retailers and agri businesses buy seeds, fertilizers, machinery and more.',
    description:
      'Four Plus is a trusted destination for agricultural needs, live on Google Play. Farmers, retailers and agricultural businesses can browse and buy seeds, fertilizers, pesticides, farm machinery, irrigation equipment and tools at competitive prices. I built the Flutter app end to end with a feature-first Clean Architecture, BLoC and Dio, and refined it with animations and interactive transitions for a smooth, modern experience.',
    tech: ['Flutter', 'Dart', 'BLoC', 'Dio', 'Clean Architecture', 'REST API'],
    features: [
      'Browse seeds, fertilizers, pesticides, machinery, irrigation equipment and tools by category',
      'Detailed product information with search and sorting',
      'Favourites to save products for later',
      'Cart management with add-to-cart and buy-now flows',
      'Secure order placement with price summary and delivery address',
      'Purchase tracking from the app',
      'Animations and interactive transitions for a smoother UI',
      'Feature-first Clean Architecture with BLoC and a Dio networking layer',
    ],
    role: 'Sole Flutter developer — built the whole app from start to Play Store release.',
    image: '/images/projects/fourplus.jpg',
    preview: 'phone-shop',
    accent: ['#2F6B3F', '#E8A33D'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.teckzar.four_plus',
    },
    featured: true,
    caseStudy: {
      challenge:
        'Farmers, retailers and agri businesses need one place to source a wide range of farming supplies at fair prices, on the phones they already use.',
      approach:
        'Build on a feature-first Clean Architecture with BLoC and Dio for a modular, fast codebase, then polish the experience with animations and interactive transitions.',
    },
  },
  {
    slug: 'valentine-starry-portfolio',
    title: 'Valentine Starry — Client Portfolio',
    category: 'web',
    year: '2026',
    summary:
      'A personal portfolio website for a brand strategist, brand designer and UX researcher — my first client project.',
    description:
      'A portfolio website built for a client who works in brand strategy, brand design and UX research. I built it with React and a feature-first architecture, keeping content in a single config, splitting code by route, and layering in scroll-driven motion while respecting reduced-motion preferences.',
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'Motion', 'CSS Modules', 'Vercel'],
    features: [
      'Sections for welcome, about, projects, client testimonials and contact',
      'Dedicated project pages with client-side routing',
      'Branded loading screen and scroll-driven animations',
      'Reveal-on-scroll effects with IntersectionObserver',
      'Honours the reduced-motion accessibility setting',
      'Route-based code splitting with React lazy and Suspense',
      'Downloadable résumé and one-tap email and phone contact',
      'Feature-first folder structure with content driven from a single config',
    ],
    role: 'Developer — built the whole site from start to deployment for the client.',
    image: '/images/projects/valentine-starry.jpg',
    preview: 'browser-landing',
    accent: ['#C9A66B', '#8FB3A0'],
    links: {
      live: 'https://valentine-portfolio-rose.vercel.app/',
      github: 'https://github.com/jacksonealoinfotech/valentine_portfolio',
    },
    featured: true,
    caseStudy: {
      challenge:
        'A designer’s portfolio has to feel as crafted as the work it presents, while staying fast and easy to update.',
      approach:
        'Organise the site feature-first, keep every piece of content in one config, split code by route, and use motion deliberately, with a reduced-motion fallback.',
    },
  },
  {
    slug: 'cineflora-films',
    title: "Cineflora Film's — Wedding Studio Website",
    category: 'web',
    year: '2026',
    summary:
      'An SEO-first Next.js website for a Tamil wedding photography and cinema studio.',
    description:
      "A client website for Cineflora Film's, a photography and cinema house from Tamil Nadu that films Tamil weddings, bridal portraits, model editorials and family functions. I chose Next.js so every page is server-rendered with full metadata, structured data and a sitemap, so the studio can be found on search engines, and paired it with a cinematic, motion-rich design that matches the brand.",
    tech: ['Next.js', 'React', 'TypeScript', 'SEO', 'Schema.org', 'Vercel'],
    features: [
      'Server-rendered pages so search engines see the full content',
      'SEO metadata, Open Graph and Twitter cards with a generated share image',
      'Schema.org structured data for a local professional service',
      'Auto-generated sitemap.xml and robots.txt',
      'Filterable portfolio across weddings, model editorials and ceremonies',
      'Tamil wedding traditions section with bilingual Tamil and English labels',
      'Service packages with expandable inclusion details',
      'Booking enquiry form with date and event-type selection',
      'Cinematic intro and scroll-driven animations',
    ],
    role: 'Developer — built the whole site from start to deployment for the client.',
    image: '/images/projects/cineflora-films.jpg',
    preview: 'browser-landing',
    accent: ['#B8860B', '#7A1F2B'],
    links: {
      live: 'https://cineflorafilms.vercel.app/',
      github: 'https://github.com/jacksonealoinfotech/cineflorafilms',
    },
    featured: true,
    caseStudy: {
      challenge:
        'A wedding studio wins most of its bookings through search and social, so the site has to rank well and feel as cinematic as the films.',
      approach:
        'Use Next.js server rendering with complete metadata, structured data and a sitemap for search, then build an editorial, motion-led design around the studio’s Tamil wedding work.',
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
