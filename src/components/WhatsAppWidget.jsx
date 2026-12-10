import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl } from '../lib/utils'

const WHATSAPP_TOPICS = [
  {
    title: 'Website & Website Redesign',
    subtitle: 'Clinics, Hotels, Schools & Brands',
    message:
      'Hi SCALE team, I would like to discuss a website or website redesign project.',
  },
  {
    title: 'Custom Booking & Dashboard',
    subtitle: 'Appointments, Rooms, Tables & Slots',
    message:
      'Hi SCALE team, I need a custom booking system or management dashboard.',
  },
  {
    title: 'Software, Apps & Startup MVP',
    subtitle: 'Tailored Workflows & Launch-Ready MVPs',
    message:
      'Hi SCALE team, I am interested in custom software, web/mobile apps, or a startup MVP.',
  },
  {
    title: 'Wedding Website & Invite',
    subtitle: 'RSVP Tracking & Event Schedules',
    message:
      'Hi SCALE team, I would like to build a custom wedding website and digital invite.',
  },
]

export default function WhatsAppWidget({ isOpen, onToggle }) {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onToggle(false)
      }
    }
    const handlePointerDown = (e) => {
      if (
        isOpen &&
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        onToggle(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen, onToggle])

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-topic-popup"
            role="dialog"
            aria-label="Choose a WhatsApp inquiry topic"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.9, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 10 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            className="w-80 rounded-2xl shadow-2xl border border-[#E5DFD3] bg-white overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#1B3A63] text-white p-4 flex items-start justify-between gap-3">
              <div>
                <p className="font-heading text-base font-bold leading-tight">
                  How can we help?
                </p>
                <p className="text-xs text-white/80 mt-1">
                  Select a topic to chat on WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close WhatsApp popup"
                className="cursor-pointer h-7 w-7 rounded-md inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Clickable Topic Options */}
            <div className="p-3 space-y-2 bg-[#FAF8F5]">
              {WHATSAPP_TOPICS.map((topic) => (
                <a
                  key={topic.title}
                  href={buildWhatsAppUrl(topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onToggle(false)}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E5DFD3] bg-white hover:border-[#1B3A63] px-3.5 py-2.5 transition-all duration-150"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1B3A63] group-hover:text-[#B8252A] transition-colors">
                      {topic.title}
                    </div>
                    <div className="text-xs text-[#475569] mt-0.5">
                      {topic.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-[#1B3A63]/50 group-hover:text-[#B8252A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Deep Navy Launcher Button */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-topic-popup"
        aria-label={isOpen ? 'Close WhatsApp helper' : 'Open WhatsApp helper'}
        className="cursor-pointer bg-[#1B3A63] hover:bg-[#132B4A] text-white w-12 h-12 rounded-xl shadow-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
