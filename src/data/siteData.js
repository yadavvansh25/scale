export const MEGA_MENU_SERVICES = [
  {
    id: 'websites-software',
    title: 'Websites & Custom Software',
    description: 'Custom-coded sites, dashboards, SaaS',
    href: '#services',
    previewType: 'software',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    description: 'React Native, Jetpack Compose, Play Store apps',
    href: '#services',
    previewType: 'mobile',
  },
  {
    id: 'ai-cloud',
    title: 'AI & Cloud Automation',
    description: 'FastAPI, Supabase, AI assistants, cloud scale',
    href: '#services',
    previewType: 'cloud',
  },
]

export const COLLAGE_COLUMNS = [
  // Column 1 (scrolls upward)
  [
    {
      id: 'ankita-clinic',
      title: 'Dr. Ankita Agrawal Clinic',
      category: 'Healthcare · Website & Portal',
      variant: 'clinic',
    },
    {
      id: 'vayumitra-ai',
      title: 'VayuMitra AI',
      category: 'AI & Cloud · Urban AQI',
      variant: 'airquality',
    },
  ],
  // Column 2 (scrolls downward)
  [
    {
      id: 'panchwati-hotel',
      title: 'Panchwati Hotel & Arogyadham',
      category: 'Hospitality · Booking Desk',
      variant: 'hospitality',
    },
    {
      id: 'eventcraft-ai',
      title: 'EventCraft AI',
      category: 'GenAI · Event Assistant',
      variant: 'eventcraft',
    },
  ],
  // Column 3 (scrolls upward)
  [
    {
      id: 'kissanops-yukti',
      title: 'KissanOps (YUKTI)',
      category: 'AgriTech · Android App',
      variant: 'agritech',
    },
    {
      id: 'aaradhya-beauty',
      title: 'Aaradhya Beauty Parlour',
      category: 'Luxury Brand · Mobile Web',
      variant: 'beauty',
    },
  ],
]

export const GLOBAL_REGIONS = [
  { id: 'in', flag: '🇮🇳', name: 'India', coords: [23.2599, 77.4126] },
  { id: 'us', flag: '🇺🇸', name: 'United States', coords: [37.7749, -122.4194] },
  { id: 'uk', flag: '🇬🇧', name: 'United Kingdom', coords: [51.5072, -0.1276] },
  { id: 'ae', flag: '🇦🇪', name: 'UAE', coords: [25.2048, 55.2708] },
  { id: 'ie', flag: '🇮🇪', name: 'Ireland', coords: [53.3498, -6.2603] },
  { id: 'sg', flag: '🇸🇬', name: 'Singapore', coords: [1.3521, 103.8198] },
]

export const SERVICES_CARDS = [
  {
    id: 'websites-software',
    title: 'Websites & Custom Software',
    description:
      'Custom-coded websites, booking systems, and dashboards built to load fast and bring in business.',
    items: [
      { num: '01', label: 'Custom-coded websites' },
      { num: '02', label: 'Booking & admin dashboards' },
      { num: '03', label: 'E-commerce platforms' },
      { num: '04', label: 'Custom SaaS & MVPs' },
    ],
    theme: 'navy',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    description:
      'High-performance Android and cross-platform apps engineered for speed and real-world usability.',
    items: [
      { num: '01', label: 'Android & cross-platform apps' },
      { num: '02', label: 'React Native & Jetpack Compose' },
      { num: '03', label: 'Voice & offline-first UX' },
      { num: '04', label: 'Play Store deployment' },
    ],
    theme: 'crimson',
  },
  {
    id: 'ai-cloud',
    title: 'AI & Cloud Systems',
    description:
      'Intelligent AI workflows, scalable APIs, and rock-solid cloud deployments that automate growth.',
    items: [
      { num: '01', label: 'AI assistants & automation' },
      { num: '02', label: 'FastAPI & Supabase backends' },
      { num: '03', label: 'Third-party API integrations' },
      { num: '04', label: 'Cloud hosting & monthly AMC' },
    ],
    theme: 'cream',
  },
]
