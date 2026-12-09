import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FOUNDER_PILLARS = ['Clean Engineering', 'Fast Delivery', 'Revenue First']

export default function Founder() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          content,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="py-24 bg-white border-t border-[#E5DFD3]"
    >
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
            FOUNDER, SCALE
          </p>

          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl lg:text-6xl text-[#1B3A63] mt-3 leading-[1.04] tracking-tight">
            VANSH YADAV
          </h2>

          <blockquote className="text-xl sm:text-2xl text-[#2C251D] font-medium leading-relaxed mt-6 max-w-2xl">
            “An engineer who believes your website and software should be your
            hardest-working salesperson — not just an online brochure.”
          </blockquote>

          <div className="flex flex-wrap gap-3 mt-8">
            {FOUNDER_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="bg-[#FAF8F5] border border-[#E5DFD3] text-[#1B3A63] px-4 py-2 rounded-md text-sm font-semibold"
              >
                {pillar}
              </span>
            ))}
          </div>

          <p className="font-['Playfair_Display'] italic text-2xl text-[#1B3A63]/80 mt-8">
            Vansh Yadav
          </p>
        </div>

        {/* Right Framed Editorial Portrait Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E5DFD3] shadow-xl aspect-[4/5] relative">
            {!imgFailed ? (
              <img
                src="/founder.jpg"
                alt="Vansh Yadav, Founder of SCALE"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center block"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col justify-between p-8"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(27, 58, 99, 0.08) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#1B3A63]/70">
                  <span>SCALE Studio</span>
                  <span className="text-[#B8252A]">India</span>
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div className="h-32 w-32 rounded-2xl border border-[#E5DFD3] bg-white shadow-sm flex items-center justify-center">
                    <span className="font-['Archivo_Black'] text-4xl text-[#1B3A63] tracking-tight">
                      VY
                    </span>
                  </div>
                  <div className="font-heading text-xl font-bold text-[#1B3A63] mt-5">
                    Vansh Yadav
                  </div>
                  <div className="text-sm text-[#475569] mt-1">
                    Founder &amp; Lead Engineer
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5DFD3] flex items-center justify-between text-xs font-medium text-[#475569]">
                  <span>Software · Cloud · Apps</span>
                  <span className="font-semibold text-[#1B3A63]">Est. 2026</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
