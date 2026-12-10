import CardDeal from './CardDeal'

const DEAL_FACILITIES = [
  {
    num: '01',
    title: 'WEBSITES',
    tag: 'Fast & SEO-Ready',
    description:
      'Custom-coded business websites & landing pages engineered to load sub-1s and convert visitors into inquiries.',
  },
  {
    num: '02',
    title: 'SOFTWARE',
    tag: 'Dashboards & SaaS',
    description:
      'Tailored booking portals, billing systems, admin panels & custom web apps built for your exact workflow.',
  },
  {
    num: '03',
    title: 'MOBILE APPS',
    tag: 'Android & Cross-Platform',
    description:
      'High-performance React Native & Jetpack Compose apps with offline-first UX and Play Store launch.',
  },
  {
    num: '04',
    title: 'AI & CLOUD',
    tag: 'Automation & AMC',
    description:
      'AI assistants, FastAPI + Supabase backends, WhatsApp workflows, cloud hosting & reliable monthly care.',
  },
]

export default function ScaleFacilitiesDeal({ id = 'services' }) {
  const cardNodes = DEAL_FACILITIES.map((item) => (
    <article
      key={item.num}
      className="w-full h-full [container-type:size] bg-[var(--deal-bg,#FAF8F5)] text-[var(--deal-ink,#1B3A63)] border border-[#1B3A63]/10 p-4 sm:p-[6cqw] flex flex-col justify-between select-none"
    >
      {/* Top Row: Numbered Tag + Subtle Pill */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-heading tabular-nums text-[clamp(0.75rem,3.6cqw,1rem)] font-extrabold tracking-widest opacity-80">
          {item.num}
        </span>
        <span
          className="px-[3cqw] py-[1cqw] rounded-full text-[clamp(0.625rem,2.8cqw,0.8125rem)] font-semibold tracking-wide"
          style={{
            backgroundColor: 'var(--deal-badge-bg, rgba(27, 58, 99, 0.08))',
            color: 'var(--deal-badge-ink, #1B3A63)',
          }}
        >
          {item.tag}
        </span>
      </div>

      {/* Middle / Bottom: Bold Archivo Black Title + Crisp 1-Line Description */}
      <div className="space-y-[2.2cqw]">
        <h3 className="font-heading font-bold uppercase text-[clamp(1.1rem,8cqw,2rem)] leading-[1.04] tracking-[-0.02em]">
          {item.title}
        </h3>
        <p className="text-[clamp(0.72rem,3.35cqw,0.95rem)] leading-[1.45] font-medium text-[var(--deal-mute,#475569)]">
          {item.description}
        </p>
      </div>
    </article>
  ))

  return (
    <section id={id} data-snap-section="true" className="relative w-full">
      <CardDeal
        cards={cardNodes}
        columns={2}
        aspect={0.62}
        radius={22}
        length={3.6}
        tint="#B8252A"
        tintInk="#FAF8F5"
        curl={100}
        shade="#081326"
      >
        {/* Base Layer: Deep Editorial Navy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0E1F3A] z-0"
        />

        {/* Rising Ambient Bloom driven by --form */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            opacity: 'calc(0.28 + var(--form, 0) * 0.72)',
            transform:
              'translate3d(0, calc((1 - var(--form, 0)) * 22vh), 0) scale(calc(0.92 + var(--form, 0) * 0.14))',
            background:
              'radial-gradient(65% 58% at 50% 82%, rgba(242, 183, 5, 0.28) 0%, rgba(184, 37, 42, 0.42) 32%, rgba(27, 58, 99, 0.55) 66%, rgba(14, 31, 58, 0) 100%)',
          }}
        />

        {/* Bottom Seamless Fade into Warm Off-White (#FAF8F5) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24svh] z-30"
          style={{
            opacity: 'var(--form, 0)',
            background:
              'linear-gradient(to bottom, rgba(250, 248, 245, 0) 0%, #FAF8F5 100%)',
          }}
        />

        {/* Pinned Center Intro Headline */}
        <div
          className="pointer-events-none absolute inset-0 z-[15] flex flex-col items-center justify-center text-center px-4 sm:px-6 will-change-transform"
          style={{
            opacity: 'clamp(0, 1 - var(--p, 0) * 5.8, 1)',
            transform: 'translate3d(0, calc(var(--p, 0) * -170px), 0)',
            filter: 'blur(calc(min(1, var(--p, 0) * 5.5) * 10px))',
          }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B705] mb-3">
            WHO WE ARE · WHAT WE BUILD
          </p>
          <h2 className="font-['Cinzel',serif] font-bold uppercase text-[clamp(1.85rem,7vw,4.25rem)] leading-[1.06] tracking-[0.02em] text-white max-w-4xl">
            FOUR CORE FACILITIES.
            <span className="block text-white/55">SCROLL TO DEAL THEM.</span>
          </h2>
        </div>
      </CardDeal>

      {/* Short Transition Strip Below CardDeal */}
      <div className="bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 text-center border-b border-[#E5DFD3]">
        <p className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-3xl text-[#1B3A63] tracking-[0.02em]">
          Built in India. Engineered to{' '}
          <span className="text-[#B8252A]">Scale.</span>
        </p>
        <p className="text-sm sm:text-base text-[#475569] mt-2.5 max-w-xl mx-auto">
          Move your cursor across the grid above or keep scrolling to see our work.
        </p>
      </div>
    </section>
  )
}
