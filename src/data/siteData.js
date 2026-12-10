export const CORE_SERVICES = [
  {
    id: 'website-redesign',
    num: '01',
    title: 'Website & Website Redesign',
    enquiryValue: 'Website & Website Redesign',
    tag: 'Fast & High-Converting',
    description:
      'Fast, modern websites built from scratch or redesigned to turn visitors into real enquiries.',
    href: '#services',
    iconName: 'Globe',
  },
  {
    id: 'custom-software',
    num: '02',
    title: 'Custom Software',
    enquiryValue: 'Custom Software',
    tag: 'Workflow Systems',
    description:
      'Tailored internal tools and business software built around your exact daily workflow.',
    href: '#services',
    iconName: 'Settings2',
  },
  {
    id: 'web-mobile-apps',
    num: '03',
    title: 'Web & Mobile Applications',
    enquiryValue: 'Web & Mobile Applications',
    tag: 'Cross-Platform',
    description:
      'Smooth, cross-platform apps engineered for speed, reliability, and everyday usability.',
    href: '#services',
    iconName: 'Smartphone',
  },
  {
    id: 'wedding-websites',
    num: '04',
    title: 'Wedding Websites & Digital Invites',
    enquiryValue: 'Wedding Website & Digital Invite',
    tag: 'RSVP & Showcases',
    description:
      'Bespoke, story-driven wedding websites with RSVP tracking, event schedules, and gallery showcases.',
    href: '#services',
    iconName: 'HeartHandshake',
  },
  {
    id: 'booking-dashboards',
    num: '05',
    title: 'Custom Booking & Management Dashboards',
    enquiryValue: 'Custom Booking & Management Dashboard',
    tag: 'Admin & Scheduling',
    description:
      'Automated appointment, table, room, or slot booking systems with an easy admin control panel.',
    href: '#services',
    iconName: 'CalendarCheck',
  },
  {
    id: 'startup-mvp',
    num: '06',
    title: 'Startup MVP Software',
    enquiryValue: 'Startup MVP Software',
    tag: 'Launch-Ready Speed',
    description:
      'Launch-ready minimum viable products built fast so you can validate, pitch, and onboard early users.',
    href: '#services',
    iconName: 'Rocket',
  },
]

export const MEGA_MENU_SERVICES = CORE_SERVICES

export const ENQUIRY_SERVICES = CORE_SERVICES.map((s) => s.enquiryValue)

export const ENQUIRY_INDUSTRIES = [
  'Private Clinic / Doctor',
  'Hotel / Restaurant',
  'Private School',
  'Startup / Other',
]

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Requirement Doc',
    caption: 'Step 01 · Scope & Blueprint',
    posterSrc: '/process/step-01.png',
    description:
      'Clear scope, feature list, timeline, and deliverables locked before coding begins.',
  },
  {
    step: '02',
    title: 'Wireframe / UI Approval',
    caption: 'Step 02 · Wireframe & UI',
    posterSrc: '/process/step-02.png',
    description:
      'Interactive layout structure and visual UI design shared for your approval first.',
  },
  {
    step: '03',
    title: 'Development',
    caption: 'Step 03 · Full-Stack Build',
    posterSrc: '/process/step-03.png',
    description:
      'Full-stack frontend, backend, database, and admin dashboard engineered cleanly.',
  },
  {
    step: '04',
    title: 'Testing',
    caption: 'Step 04 · QA & Speed Check',
    posterSrc: '/process/step-04.png',
    description:
      'End-to-end QA across mobile, desktop, speed, forms, and booking workflows.',
  },
  {
    step: '05',
    title: 'Handover',
    caption: 'Step 05 · Live Launch',
    posterSrc: '/process/step-05.png',
    description:
      'Live deployment, domain/SSL setup, admin walkthrough, and full ownership handover.',
  },
]

export const CLIENT_INDUSTRIES = [
  {
    id: 'clinics-doctors',
    num: '01',
    eyebrow: 'HEALTHCARE & SPECIALISTS',
    title: 'Private Clinics & Doctors',
    src: '/industries/clinics.png',
    caption:
      'Patient appointment booking, treatment showcases & clinic management dashboards.',
    ctaLabel: 'View Dr. Ankita Agrawal Case Study ↗',
    ctaAction: 'case-study',
    enquiryIndustry: 'Private Clinic / Doctor',
    suggestedService: 'Custom Booking & Management Dashboard',
    summary:
      'Built to turn local patient searches into confirmed clinic appointments without manual reception back-and-forth.',
    highlights: [
      'Online appointment slot booking & WhatsApp reminders',
      'Treatment showcases, doctor credentials & Google review trust',
      'Custom doctor & front-desk clinic management dashboards',
    ],
    caseStudyLabel: 'View Dr. Ankita Agrawal Clinic Case Study',
    caseStudyHref: '#case-study',
    liveDemoUrl: 'https://skin-one-clinic.vercel.app',
  },
  {
    id: 'hotels-restaurants',
    num: '02',
    eyebrow: 'HOSPITALITY & DINING',
    title: 'Hotels & Restaurants',
    src: '/industries/hospitality.png',
    caption:
      'Direct room & table booking flows, digital menus & luxury editorial websites.',
    ctaLabel: 'Start Hospitality Project →',
    ctaAction: 'enquiry',
    enquiryIndustry: 'Hotel / Restaurant',
    suggestedService: 'Website & Website Redesign',
    summary:
      'Editorial brand websites and direct reservation flows built to drive commission-free room bookings and table requests.',
    highlights: [
      'Direct suite/room booking bars & table reservation flows',
      'Interactive digital menus, chef tasting stories & private events',
      'Mobile-first performance tailored for travellers & diners',
    ],
    caseStudyLabel: 'Explore Retreat & Hospitality Work (Aarogyadham & Masque)',
    caseStudyHref: '#portfolio',
    liveDemoUrl: 'https://arogyadham-swasthya-kutir-vudc.vercel.app/',
  },
  {
    id: 'private-schools',
    num: '03',
    eyebrow: 'EDUCATION & INSTITUTIONS',
    title: 'Private Schools & Campuses',
    src: '/industries/schools.png',
    caption:
      'Modern school websites, admission enquiry portals & parent-student hubs.',
    ctaLabel: 'Start Campus Project →',
    ctaAction: 'enquiry',
    enquiryIndustry: 'Private School',
    suggestedService: 'Website & Website Redesign',
    summary:
      'High-trust modern campus websites and structured admissions portals that give parents clear answers on day one.',
    highlights: [
      'Clean institutional websites with virtual campus tours',
      'Structured admission enquiry forms & campus visit scheduling',
      'Notices, academic calendars & parent/admin portal workflows',
    ],
    caseStudyLabel: 'Explore Campus Work (Plaksha Ridge Academy)',
    caseStudyHref: '#portfolio',
    liveDemoUrl: 'https://plaksha.edu.in',
  },
]
