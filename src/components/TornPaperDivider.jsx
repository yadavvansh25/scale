import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TornPaperDivider({ triggerRef }) {
  const dividerRef = useRef(null)

  useEffect(() => {
    const dividerEl = dividerRef.current
    if (!dividerEl) return undefined

    const heroEl = triggerRef?.current || dividerEl.closest('section')
    if (!heroEl) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(dividerEl, {
          yPercent: 120,
          opacity: 0,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: '+=250',
            scrub: true,
            invalidateOnRefresh: true,
            refreshPriority: 9,
          },
        })
      })
    }, dividerRef)

    return () => ctx.revert()
  }, [triggerRef])

  return (
    <div
      ref={dividerRef}
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 z-30 overflow-hidden pointer-events-none will-change-transform"
    >
      <img
        src="/torn-border.png.webp"
        alt=""
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="w-full h-[65px] md:h-[95px] object-cover object-center block select-none pointer-events-none"
      />
    </div>
  )
}
