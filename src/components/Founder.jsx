import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FOUNDER_PILLARS = ['Clean Engineering', 'Fast Delivery', 'Revenue First']

export default function Founder() {
  const sectionRef = useRef(null)
  const textColRef = useRef(null)
  const portraitFrameRef = useRef(null)
  const portraitInnerRef = useRef(null)
  const sigPathRef = useRef(null)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Curtain Wipe Portrait Reveal + Inner Zoom-Out
        if (portraitFrameRef.current) {
          gsap.fromTo(
            portraitFrameRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.0,
              ease: 'power4.inOut',
              scrollTrigger: {
                trigger: section,
                start: 'top 76%',
                once: true,
                refreshPriority: 2,
              },
            }
          )
        }

        if (portraitInnerRef.current) {
          gsap.fromTo(
            portraitInnerRef.current,
            { scale: 1.15 },
            {
              scale: 1,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 76%',
                once: true,
                refreshPriority: 2,
              },
            }
          )
        }

        // 2. Line-by-Line Text Stagger
        const lines = gsap.utils.toArray('.founder-line', textColRef.current)
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true,
                refreshPriority: 2,
              },
            }
          )
        }

        // 3. SVG Signature Draw-On Effect
        if (sigPathRef.current) {
          const totalLength = sigPathRef.current.getTotalLength()
          gsap.set(sigPathRef.current, {
            strokeDasharray: totalLength,
            strokeDashoffset: totalLength,
          })
          gsap.to(sigPathRef.current, {
            strokeDashoffset: 0,
            duration: 1.25,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 74%',
              once: true,
              refreshPriority: 2,
            },
          })
        }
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Column */}
        <div ref={textColRef} className="lg:col-span-7">
          <p className="founder-line text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
            FOUNDER, SCALE
          </p>

          <h2 className="founder-line font-['Archivo_Black'] uppercase text-4xl sm:text-5xl lg:text-6xl text-[#1B3A63] mt-3 leading-[1.04] tracking-tight">
            VANSH YADAV
          </h2>

          <blockquote className="founder-line text-xl sm:text-2xl text-[#2C251D] font-medium leading-relaxed mt-6 max-w-2xl">
            “An engineer who believes your website and software should be your
            hardest-working salesperson — not just an online brochure.”
          </blockquote>

          <div className="founder-line flex flex-wrap gap-3 mt-8">
            {FOUNDER_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="bg-[#FAF8F5] border border-[#E5DFD3] text-[#1B3A63] px-4 py-2 rounded-md text-sm font-semibold"
              >
                {pillar}
              </span>
            ))}
          </div>

          {/* Animated SVG Signature Draw */}
          <div className="founder-line mt-8 flex items-center gap-4">
            <svg
              viewBox="0 0 260 56"
              fill="none"
              aria-label="Vansh Yadav signature"
              className="w-48 sm:w-56 h-12 text-[#1B3A63]"
            >
              <path
                ref={sigPathRef}
                d="M12 16 C18 32 23 44 27 46 C31 48 41 18 52 10 C55 24 53 38 56 42 C60 46 68 30 75 28 C82 26 82 39 88 39 C95 39 101 25 108 26 C113 27 113 38 118 38 C124 38 130 25 137 26 C144 27 143 39 150 38 C158 37 166 13 172 10 C176 22 174 37 179 38 C185 39 194 25 202 27 C209 29 211 39 219 37 C227 35 236 27 248 28"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#475569]">
              Vansh Yadav
            </span>
          </div>
        </div>

        {/* Right Framed Editorial Portrait Card with Curtain Wipe */}
        <div className="lg:col-span-5">
          <div
            ref={portraitFrameRef}
            className="rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E5DFD3] shadow-xl aspect-[4/5] relative will-change-transform"
          >
            <div ref={portraitInnerRef} className="w-full h-full will-change-transform">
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
      </div>
    </section>
  )
}
