import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SCALE_LETTERS = ['S', 'C', 'A', 'L', 'E']

export default function Footer({ onScrollTo, onOpenWhatsApp }) {
  const footerRef = useRef(null)
  const wordmarkRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    const wordmark = wordmarkRef.current
    if (!footer || !wordmark) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const letters = gsap.utils.toArray('.footer-scale-letter', wordmark)
        if (letters.length > 0) {
          gsap.fromTo(
            letters,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: wordmark,
                start: 'top 92%',
                once: true,
                refreshPriority: 0,
              },
            }
          )
        }
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const handleAnchor = (e, href) => {
    e.preventDefault()
    if (href === '#contact') {
      onOpenWhatsApp?.()
      return
    }
    onScrollTo?.(href)
  }

  return (
    <footer
      data-snap-section="true"
      ref={footerRef}
      className="bg-[#FAF8F5] pt-14 sm:pt-20 pb-8 border-t border-[#E5DFD3] overflow-hidden"
    >
      {/* 4-Column Navigation Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#1B3A63]">
            Web &amp; Software
          </h3>
          <ul className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Custom-Coded Websites
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Booking &amp; Admin Dashboards
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                E-Commerce Platforms
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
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
          <ul className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Android &amp; Cross-Platform Apps
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                React Native &amp; Jetpack Compose
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                AI Assistants &amp; Automation
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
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
          <ul className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Clinics &amp; Healthcare
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Hotels &amp; Hospitality
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Local Brands &amp; Retail
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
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
          <ul className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-2.5 text-sm text-[#475569]">
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleAnchor(e, '#portfolio')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Our Portfolio
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleAnchor(e, '#services')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Our Services
              </a>
            </li>
            <li>
              <a
                href="#founder"
                onClick={(e) => handleAnchor(e, '#founder')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
              >
                Founders
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, '#contact')}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center font-semibold text-[#B8252A] hover:underline underline-offset-4"
              >
                Start Your Project
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Middle Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14 pt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#475569]">
        <p className="font-semibold text-[#1B3A63]">
          Built in India. Engineered for scale.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© 2026 SCALE. All rights reserved.</span>
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#1B3A63] transition-colors"
          >
            Terms
          </a>
        </div>
      </div>

      {/* Giant Letter-by-Letter Cutout "SCALE" Wordmark */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="overflow-hidden mt-10 px-2"
      >
        <div className="font-['Archivo_Black'] uppercase text-[clamp(5rem,22vw,18rem)] leading-[0.86] tracking-tighter text-center select-none flex justify-center">
          {SCALE_LETTERS.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              className="footer-scale-letter inline-block will-change-transform"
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
              {letter}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
