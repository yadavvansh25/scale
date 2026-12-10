import { SERVICES_DATA } from './servicesData'

export const CORE_SERVICES = SERVICES_DATA.map((service) => ({
  id: service.slug,
  slug: service.slug,
  num: service.num,
  title: service.title,
  enquiryValue: service.enquiryValue,
  tag: service.tag,
  description: service.tagline,
  thumbnailSrc: service.heroImage,
  href: `/services/${service.slug}`,
  iconName:
    service.slug === 'website-redesign'
      ? 'Globe'
      : service.slug === 'custom-software'
        ? 'Settings2'
        : service.slug === 'web-mobile-applications'
          ? 'Smartphone'
          : service.slug === 'wedding-websites'
            ? 'HeartHandshake'
            : service.slug === 'booking-dashboards'
              ? 'CalendarCheck'
              : 'Rocket',
}))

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
