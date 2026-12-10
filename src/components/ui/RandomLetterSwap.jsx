import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'

function createShuffledDelays(length, staggerDuration) {
  const order = Array.from({ length }, (_, idx) => idx)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = order[i]
    order[i] = order[j]
    order[j] = tmp
  }
  return order.map((rank) => rank * staggerDuration)
}

export default function RandomLetterSwap({
  label = '',
  reverse = false,
  staggerDuration = 0.03,
  className,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)
  const [charDelays, setCharDelays] = useState(() =>
    Array.from({ length: label.length }, (_, idx) => idx * staggerDuration)
  )

  const wordTokens = useMemo(() => {
    const tokens = []
    let cursor = 0
    const parts = label.split(/(\s+)/)

    for (const part of parts) {
      if (!part) continue
      if (/^\s+$/.test(part)) {
        tokens.push({
          type: 'space',
          chars: [{ char: '\u00A0', index: cursor++ }],
        })
      } else {
        tokens.push({
          type: 'word',
          chars: part.split('').map((char) => ({
            char,
            index: cursor++,
          })),
        })
      }
    }

    return tokens
  }, [label])

  const handleHoverStart = () => {
    if (shouldReduceMotion) return
    setCharDelays(createShuffledDelays(label.length, staggerDuration))
    setIsHovered(true)
  }

  const handleHoverEnd = () => {
    if (shouldReduceMotion) return
    setCharDelays(createShuffledDelays(label.length, staggerDuration))
    setIsHovered(false)
  }

  const primaryTargetY = reverse ? '135%' : '-135%'
  const secondaryRestY = reverse ? '-135%' : '135%'

  return (
    <motion.span
      aria-label={label}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      className={cn(
        'inline-flex flex-wrap items-baseline justify-center pointer-events-auto relative z-30 cursor-pointer select-none',
        className
      )}
    >
      {wordTokens.map((token, tokenIdx) => {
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
              const delay = charDelays[index] ?? 0
              const transition = {
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay,
              }

              return (
                <span
                  key={`ch-${index}`}
                  aria-hidden="true"
                  className="inline-block relative overflow-hidden align-top py-[0.16em] -my-[0.16em]"
                >
                  {/* Primary Letter Layer */}
                  <motion.span
                    initial={false}
                    animate={{
                      y: !shouldReduceMotion && isHovered ? primaryTargetY : '0%',
                    }}
                    transition={shouldReduceMotion ? { duration: 0 } : transition}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </motion.span>

                  {/* Secondary Clone Layer */}
                  <motion.span
                    initial={false}
                    animate={{
                      y: !shouldReduceMotion && isHovered ? '0%' : secondaryRestY,
                    }}
                    transition={shouldReduceMotion ? { duration: 0 } : transition}
                    className="inline-block absolute left-0 right-0 top-[0.16em] will-change-transform"
                  >
                    {char}
                  </motion.span>
                </span>
              )
            })}
          </span>
        )
      })}
    </motion.span>
  )
}
