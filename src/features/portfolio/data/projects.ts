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
    slug: 'alo-team-chat',
    title: 'ALO Team Chat',
    category: 'mobile',
    summary:
      'A real-time Flutter chat app for ALO Info-tech staff, with direct chats, private team channels, quick replies, notifications and file sharing.',
    description:
      'ALO Team Chat is the internal messaging app employees at ALO Info-tech use to talk to each other. It is live on Google Play. I built the Flutter app on WebSockets, so messages, unread counts and chat lists update as soon as something changes. Direct chats and private team channels keep conversations organised. Push notifications, quick replies, file sharing, saved messages and notes cover the rest of a team’s day.',
    tech: ['Flutter', 'Dart', 'WebSocket', 'Push Notifications', 'REST API'],
    features: [
      'Real-time messaging over WebSockets, with no refresh needed',
      'Live chat list with unread counts and online status',
      'Private channels for every team',
      'Search conversations, with All, Unread, Mentions and Pinned filters',
      'Quick replies to answer a message in one tap',
      'Push notifications and an in-app Alerts tab',
      'File sharing, with every shared file in one Files tab',
      'Saved messages and personal notes',
    ],
    role: 'Flutter developer: built the app and its real-time chat features through to Play Store release.',
    image: '/images/projects/alo-team-chat.jpg',
    preview: 'phone-chat',
    accent: ['#E8833A', '#B9531F'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=alo.teamchat.app',
    },
    featured: true,
    caseStudy: {
      challenge:
        'Employees need a fast, private way to reach each other and their teams at work. Messages and files have to arrive the moment they are sent.',
      approach:
        'Keep a persistent WebSocket connection for live messages, unread counts and chat-list updates. Add push notifications for when the app is in the background. Organise work into direct chats, team channels, files, saved messages and notes, so everything a team shares stays in one place.',
    },
  },
  {
    slug: 'alo-library',
    title: 'ALO Library',
    category: 'mobile',
    summary:
      'A Flutter library app where students browse books, check availability and keep track of what they have borrowed.',
    description:
      'ALO Library is a library companion for students, live on Google Play. Students can explore the book collection, check whether a title is available, see what they have borrowed and when it is due, and look back at their borrowing history. Notifications keep them up to date with library announcements and timing changes.',
    tech: ['Flutter', 'Dart'],
    features: [
      'Browse the book collection by category',
      'Book details with availability',
      'Currently borrowed books at a glance',
      'Return due dates',
      'Borrowing and return history',
      'Library notifications and announcements',
      'Student profile with borrowing limits',
    ],
    role: 'Flutter developer: built the app for ALO Info-tech.',
    preview: 'phone-library',
    accent: ['#8B5CF6', '#38BDF8'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.alo.library',
    },
    featured: true,
  },
  {
    slug: 'cineflora',
    title: "Cineflora Film's",
    category: 'web',
    summary:
      'A Next.js website for a Tamil wedding photography and film studio, with a filterable portfolio, packages and WhatsApp enquiries.',
    description:
      "Cineflora Film's is a photography and cinema studio from Tamil Nadu. I built its website in Next.js to present the studio's work, explain its services and packages, and make it easy for couples to get in touch. Tamil and English are used side by side in the section on wedding traditions, and enquiries go straight to the studio on WhatsApp.",
    tech: ['Next.js', 'React', 'Vercel'],
    features: [
      'Portfolio filtered by weddings, editorial work and functions',
      'Traditions section with ritual names in Tamil and English',
      'Services and four coverage packages with their inclusions',
      'Enquiry form with package and date, sent through WhatsApp',
      'Client testimonials',
      'Page title and description written for search',
    ],
    role: 'Developer: built the website for the client.',
    preview: 'browser-landing',
    accent: ['#E0566B', '#F2C94C'],
    links: {
      live: 'https://cineflorafilms.vercel.app/',
    },
    featured: true,
  },
  {
    slug: 'saferoad-ai',
    title: 'SafeRoad AI — Accident Detection & Rescue Alerts',
    category: 'fullstack',
    year: '2026',
    summary:
      'A concept web app that detects road accidents in uploaded video with a custom-trained YOLO model and is designed to alert users and admins, so rescue teams can be sent sooner.',
    description:
      'SafeRoad AI is a concept I built to shorten the time between a road accident and the arrival of help. You upload dashcam or CCTV footage and the model checks whether it contains an accident. The idea is that the user and the admin are both notified, so the admin can send a rescue team immediately. Camera linking is a prototype screen for now, and live camera detection is the next step. I trained the YOLO model on two classes, accident and non-accident, using a Roboflow dataset and 5,000 images I collected.',
    tech: [
      'React',
      'FastAPI',
      'Python',
      'YOLO',
      'Roboflow',
      'WebSocket',
      'Ant Design',
      'React Query',
      'Vercel',
    ],
    features: [
      'FastAPI backend behind the React app',
      'Custom-trained YOLO model with accident and non-accident classes',
      'Upload dashcam or CCTV footage and run accident detection on it',
      'Dashboard and filterable detection results for every analysed video',
      'Camera linking screen (prototype; live camera detection is planned)',
      'Alert flow designed for users and admins over WebSockets',
      'Accident map with locations, confidence scores and date filters',
      'Emergency responder sign-up with admin approval',
      'Role-based access for users, responders and admins',
    ],
    role: 'Developer — built the React app and FastAPI backend, collected the images and trained the detection model.',
    image: '/images/projects/saferoad-ai.jpg',
    preview: 'browser-dashboard',
    accent: ['#3B82F6', '#EF4444'],
    links: {
      live: 'https://resqroad-user.vercel.app/',
    },
    featured: true,
    caseStudy: {
      challenge:
        'After a road accident, every minute counts, but help often depends on someone at the scene making a call.',
      approach:
        'Train a YOLO model to tell accident footage from normal traffic, then build an application around it where the user and the admin are alerted and a rescue team can be sent. Start with uploaded video to prove the concept, with live cameras as the next step.',
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
