export const FILTER_GROUPS = [
  'All',
  'Hospitality & Food',
  'Health & Fitness',
  'Commerce & SaaS',
  'Education & Events',
]

export const PROJECTS = [
  {
    id: 'postcard-manor',
    title: 'The Postcard Manor',
    category: '5-Star Hotel',
    filterGroup: 'Hospitality & Food',
    tagline: 'Boutique Heritage Estates Across Goa & Coorg',
    description:
      'Editorial hospitality experience featuring slow-luxury estate storytelling, real-time suite availability, and instant direct reservations.',
    motionStyle: 'Full-Bleed Cinematic Scroll & Live Suite Booking Bar',
    metrics: [
      { value: '+64%', label: 'Direct Suite Bookings' },
      { value: '0.7s', label: 'Hero First Paint' },
    ],
    techStack: ['React', 'GSAP', 'Supabase'],
    cardBg: '#1C252C',
    accentColor: '#D4AF37',
    portraitCover: '/covers-portrait/hotel.png',
    landscapeCover: '/covers-landscape/hotel1.png',
    liveUrl: 'https://thepostcardmanor.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'plaksha-ridge',
    title: 'Plaksha Ridge Academy',
    category: 'Private School & Campus',
    filterGroup: 'Education & Events',
    tagline: 'Next-Gen STEM & Leadership University Campus',
    description:
      'Interactive academic showcase with guided virtual campus exploration, curriculum pathways, and a streamlined parent admissions funnel.',
    motionStyle: 'Interactive Campus Tour & Admission Funnel',
    metrics: [
      { value: '3.2x', label: 'Admission Inquiries' },
      { value: '100%', label: 'Mobile Responsive' },
    ],
    techStack: ['React', 'Lenis', 'Tailwind'],
    cardBg: '#1B3A63',
    accentColor: '#F2B705',
    portraitCover: '/covers-portrait/school.png',
    landscapeCover: '/covers-landscape/school1.png',
    liveUrl: 'https://plaksharidge.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'pulsering-health',
    title: 'PulseRing Health',
    category: 'Doctors & HealthTech',
    filterGroup: 'Health & Fitness',
    tagline: 'Preventive Diagnostics & Specialist Telehealth',
    description:
      'Biometric health web platform pairing 3D scroll-driven telemetry visuals with instant doctor slot booking and patient reports.',
    motionStyle: '3D Scroll-Linked Health Visuals & Instant Slot Booking',
    metrics: [
      { value: '100%', label: 'Digital Consults' },
      { value: '< 0.8s', label: 'API Slot Sync' },
    ],
    techStack: ['Three.js', 'FastAPI', 'React'],
    cardBg: '#0F172A',
    accentColor: '#10B981',
    portraitCover: '/covers-portrait/medical.png',
    landscapeCover: '/covers-landscape/medical1.png',
    liveUrl: 'https://pulseringhealth.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'masque-table',
    title: 'Masque Table',
    category: 'Fine-Dining Restaurant',
    filterGroup: 'Hospitality & Food',
    tagline: 'Seasonal Tasting Room · Mumbai',
    description:
      'Editorial culinary storytelling showcasing seasonal tasting menus, chef pairings, and frictionless 1-click table reservations.',
    motionStyle: 'Editorial Parallax Menu & 1-Click Table Reservation',
    metrics: [
      { value: '98%', label: 'Weekend Seat Fill' },
      { value: '1-Tap', label: 'Table Booking' },
    ],
    techStack: ['React', 'GSAP', 'Motion'],
    cardBg: '#4A1C1A',
    accentColor: '#E8D5B7',
    portraitCover: '/covers-portrait/restaurant.png',
    landscapeCover: '/covers-landscape/restaurant1.png',
    liveUrl: 'https://masquetable.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'cultforge-arena',
    title: 'CultForge Arena',
    category: 'GYM & Fitness',
    filterGroup: 'Health & Fitness',
    tagline: 'High-Intensity Strength & Conditioning Clubs',
    description:
      'High-energy kinetic fitness platform built for instant trial class passes, trainer rosters, and live studio batch capacity.',
    motionStyle: 'Kinetic Typography & Live Class Pass Booking',
    metrics: [
      { value: '+82%', label: 'Trial Pass Signups' },
      { value: '60fps', label: 'Kinetic Motion' },
    ],
    techStack: ['React', 'Motion', 'Node.js'],
    cardBg: '#18181B',
    accentColor: '#EF4444',
    portraitCover: '/covers-portrait/gym.png',
    landscapeCover: '/covers-landscape/gym1.png',
    liveUrl: 'https://cultforgearena.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'atelier-luxe',
    title: 'Atelier Luxe',
    category: 'Luxury Salon & Grooming',
    filterGroup: 'Health & Fitness',
    tagline: 'Bespoke Hair, Bridal & Skin Studio',
    description:
      'Minimalist luxury service showcase enabling effortless treatment browsing, stylist selection, and instant WhatsApp appointment confirmation.',
    motionStyle: 'Silky Service Showcase & Stylist Appointment Flow',
    metrics: [
      { value: '2.4x', label: 'Repeat Bookings' },
      { value: '0.6s', label: 'Mobile Load Speed' },
    ],
    techStack: ['React', 'Vite', 'Tailwind'],
    cardBg: '#F3EFE6',
    accentColor: '#5C2D16',
    portraitCover: '/covers-portrait/salon.png',
    landscapeCover: '/covers-landscape/salon1.png',
    liveUrl: 'https://atelierluxe.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'atherflow-450x',
    title: 'AtherFlow 450X',
    category: '3D E-Commerce',
    filterGroup: 'Commerce & SaaS',
    tagline: 'Smart Urban Mobility & Flagship Gear Store',
    description:
      'Scroll-choreographed D2C product showcase with interactive variant customization, instant spec comparison, and zero-friction checkout.',
    motionStyle: '3D Product Scroll Zoom & Buttery Checkout UX',
    metrics: [
      { value: '+47%', label: 'Cart Conversion' },
      { value: '99/100', label: 'Lighthouse Perf' },
    ],
    techStack: ['React', 'GSAP', 'Razorpay'],
    cardBg: '#0F2537',
    accentColor: '#38BDF8',
    portraitCover: '/covers-portrait/ecommerce.png',
    landscapeCover: '/covers-landscape/ecommerce1.png',
    liveUrl: 'https://atherflow450x.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'smoor-bakehouse',
    title: 'Smoor Bakehouse',
    category: 'Artisanal Bakery',
    filterGroup: 'Hospitality & Food',
    tagline: 'Single-Origin Couverture & Patisserie',
    description:
      'Rich dessert-led ordering flow featuring parallax patisserie cards, custom celebration hampers, and same-day city dispatch.',
    motionStyle: 'Parallax Dessert Cards & Instant Online Ordering',
    metrics: [
      { value: '+58%', label: 'Direct Orders' },
      { value: '30m', label: 'Express Dispatch' },
    ],
    techStack: ['React', 'Tailwind', 'Supabase'],
    cardBg: '#5C2D16',
    accentColor: '#F59E0B',
    portraitCover: '/covers-portrait/bakery.png',
    landscapeCover: '/covers-landscape/bakery1.png',
    liveUrl: 'https://smoorbakehouse.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'slotsync-pro',
    title: 'SlotSync Pro',
    category: 'Booking Management System',
    filterGroup: 'Commerce & SaaS',
    tagline: 'Creator & Clinic Scheduling SaaS Engine',
    description:
      'Clean operational SaaS dashboard combining live calendar slots, automated WhatsApp reminders, and instant payout reconciliation.',
    motionStyle: 'Interactive Calendar Slots & Automated WhatsApp Alerts',
    metrics: [
      { value: '-70%', label: 'No-Show Rate' },
      { value: '99.98%', label: 'API Uptime' },
    ],
    techStack: ['React', 'FastAPI', 'PostgreSQL'],
    cardBg: '#1E293B',
    accentColor: '#6366F1',
    portraitCover: '/covers-portrait/booking.png',
    landscapeCover: '/covers-landscape/booking1.png',
    liveUrl: 'https://slotsyncpro.vercel.app', // Replace with custom live domain anytime
  },
  {
    id: 'vowcraft-royal',
    title: 'VowCraft Royal',
    category: 'Wedding Card Website',
    filterGroup: 'Education & Events',
    tagline: 'Destination Celebration · Udaipur Palace',
    description:
      'Cinematic digital wedding invite with animated crest reveal, multi-day itinerary timeline, travel concierge, and instant guest RSVP.',
    motionStyle: 'Animated Invite Reveal, Event Timeline & Live RSVP',
    metrics: [
      { value: '420+', label: 'Live RSVPs' },
      { value: '4 Days', label: 'Event Itinerary' },
    ],
    techStack: ['React', 'GSAP', 'Motion'],
    cardBg: '#8B1A1F',
    accentColor: '#F2B705',
    portraitCover: '/covers-portrait/wedding.png',
    landscapeCover: '/covers-landscape/wedding1.png',
    liveUrl: 'https://vowcraftroyal.vercel.app', // Replace with custom live domain anytime
  },
]

export const HERO_COLLAGE_COLUMNS = [
  // Col 1 (Up): 3 cards
  [PROJECTS[0], PROJECTS[3], PROJECTS[6]],
  // Col 2 (Down): 3 cards
  [PROJECTS[1], PROJECTS[4], PROJECTS[7]],
  // Col 3 (Up): 3 cards
  [PROJECTS[2], PROJECTS[5], PROJECTS[8]],
  // Col 4 (Down): 3 cards (edge visible at rest, revealed fully on scroll)
  [PROJECTS[9], PROJECTS[0], PROJECTS[4]],
  // Col 5 (Up): 3 cards (revealed on scroll)
  [PROJECTS[3], PROJECTS[7], PROJECTS[1]],
  // Col 6 (Down): 3 cards (revealed on scroll)
  [PROJECTS[5], PROJECTS[8], PROJECTS[2]],
]
