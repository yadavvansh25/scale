import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'

const DEFAULT_LETTER_IMAGES = [
  '/covers-landscape/hotel1.png',
  '/covers-landscape/restaurant1.png',
  '/covers-landscape/medical1.png',
  '/covers-landscape/ecommerce1.png',
  '/covers-landscape/wedding1.png',
]

export default function RevealText({
  text = '',
  fontSize = 'text-2xl sm:text-3xl lg:text-[34px] leading-none',
  textColor = 'text-[#3E2212]',
  overlayColor = 'text-[#D99B38]',
  letterDelay = 0.045,
  overlayDelay = 0.035,
  overlayDuration = 0.35,
  springDuration = 450,
  letterImages = DEFAULT_LETTER_IMAGES,
  className,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const resolvedImages = useMemo(() => {
    const valid = (letterImages || []).filter(Boolean)
    return valid.length > 0 ? valid : DEFAULT_LETTER_IMAGES
  }, [letterImages])

  // Split text into word tokens preserving exact sequential character index for spring/sweep timing
  const wordTokens = useMemo(() => {
    const tokens = []
    let cursor = 0
    const parts = text.split(/(\s+)/)

    for (const part of parts) {
      if (!part) continue
      const isSpace = /^\s+$/.test(part)
      if (isSpace) {
        tokens.push({
          type: 'space',
          chars: [{ char: '\u00A0', index: cursor++ }],
        })
      } else {
        const chars = part.split('').map((char) => ({
          char,
          index: cursor++,
        }))
        tokens.push({
          type: 'word',
          chars,
        })
      }
    }

    return { tokens, totalChars: cursor }
  }, [text])

  const sweepStartSec =
    wordTokens.totalChars * letterDelay + springDuration / 1000

  return (
    <div
      aria-label={text}
      className={cn(
        'flex flex-wrap items-baseline font-heading font-bold uppercase tracking-[-0.02em] select-none',
        fontSize,
        className
      )}
    >
      {wordTokens.tokens.map((token, tokenIdx) => {
        if (token.type === 'space') {
          return (
            <span
              key={`sp-${tokenIdx}`}
              aria-hidden="true"
              className="inline-block min-w-[0.3em]"
            >
              {'\u00A0'}
            </span>
          )
        }

        return (
          <span
            key={`wd-${tokenIdx}`}
            className="inline-flex items-baseline whitespace-nowrap"
          >
            {token.chars.map(({ char, index }) => {
              const isHovered = hoveredIndex === index
              const imgSrc = resolvedImages[index % resolvedImages.length]

              return (
                <motion.span
                  key={`ch-${index}`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  initial={
                    shouldReduceMotion
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  animate={{ scale: 1, opacity: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          delay: index * letterDelay,
                          type: 'spring',
                          damping: 10,
                          stiffness: 200,
                          mass: 0.8,
                        }
                  }
                  className="relative inline-block cursor-pointer will-change-transform"
                >
                  {/* Base Letter Color Layer */}
                  <span
                    className={cn(
                      'inline-block transition-opacity duration-200',
                      textColor,
                      isHovered ? 'opacity-0' : 'opacity-100'
                    )}
                  >
                    {char}
                  </span>

                  {/* Hover Image-Clipped Panning Layer */}
                  <motion.span
                    aria-hidden="true"
                    animate={
                      isHovered
                        ? { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                        : undefined
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{
                      backgroundImage: `url("${imgSrc}")`,
                      backgroundSize: '200% 200%',
                      backgroundPosition: '50% 50%',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      color: 'transparent',
                    }}
                    className={cn(
                      'pointer-events-none absolute inset-0 inline-block transition-opacity duration-200',
                      isHovered ? 'opacity-100' : 'opacity-0'
                    )}
                  >
                    {char}
                  </motion.span>

                  {/* Gold Sweep Overlay Flash After Spring Settles */}
                  {!shouldReduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{
                        delay: sweepStartSec + index * overlayDelay,
                        duration: overlayDuration,
                        times: [0, 0.25, 0.65, 1],
                        ease: 'easeInOut',
                      }}
                      className={cn(
                        'pointer-events-none absolute inset-0 inline-block',
                        overlayColor
                      )}
                    >
                      {char}
                    </motion.span>
                  )}
                </motion.span>
              )
            })}
          </span>
        )
      })}
    </div>
  )
}
