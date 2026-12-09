export default function Footer({ onScrollTo, onOpenWhatsApp }) {
  const handleAnchor = (e, href) => {
    e.preventDefault()
    if (href === '#contact') {
      onOpenWhatsApp?.()
      return
    }
    onScrollTo?.(href)
  }

  return (
    <footer className="bg-[#FAF8F5] pt-20 pb-8 border-t border-[#E5DFD3] overflow-hidden">
      {/* 4-Column Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-7xl mx-auto px-6">
        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#1B3A63]">
            Web &amp; Software
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Custom-Coded Websites
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Booking &amp; Admin Dashboards
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                E-Commerce Platforms
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Custom SaaS &amp; MVPs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#1B3A63]">
            Mobile &amp; AI
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Android &amp; Cross-Platform Apps
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                React Native &amp; Jetpack Compose
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                AI Assistants &amp; Automation
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Cloud Hosting &amp; AMC
              </a>
            </li>
          </ul>
        </div>

        <div id="industries">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#1B3A63]">
            Who We Work With
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Clinics &amp; Healthcare
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Hotels &amp; Hospitality
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Local Brands &amp; Retail
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Fast-Growing Startups
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#1B3A63]">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Our Portfolio
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Our Services
              </a>
            </li>
            <li>
              <a
                href="#founder"
                onClick={(e) => handleAnchor(e, '#founder')}
                className="hover:text-[#1B3A63] transition-colors"
              >
                Founder
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, '#contact')}
                className="font-semibold text-[#B8252A] hover:underline underline-offset-4"
              >
                Start Your Project
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Middle Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-14 pt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#475569]">
        <p className="font-semibold text-[#1B3A63]">
          Built in India. Engineered for scale.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© 2026 SCALE. All rights reserved.</span>
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="hover:text-[#1B3A63] transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="hover:text-[#1B3A63] transition-colors"
          >
            Terms
          </a>
        </div>
      </div>

      {/* Giant Full-Width Cutout "SCALE" Wordmark */}
      <div
        aria-hidden="true"
        className="font-['Archivo_Black'] uppercase text-[clamp(5rem,22vw,18rem)] leading-[0.82] tracking-tighter text-center select-none mt-10 px-2"
        style={{
          color: 'transparent',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          backgroundImage:
            "linear-gradient(125deg, rgba(27, 58, 99, 0.92) 0%, rgba(184, 37, 42, 0.88) 52%, rgba(27, 58, 99, 0.95) 100%), url('/hero-bg.avif')",
          backgroundBlendMode: 'multiply',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        SCALE
      </div>
    </footer>
  )
}
