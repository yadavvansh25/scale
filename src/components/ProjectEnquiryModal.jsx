import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, Copy, Sparkles, X } from 'lucide-react'
import { ENQUIRY_INDUSTRIES, ENQUIRY_SERVICES } from '../data/siteData'
import { buildWhatsAppUrl } from '../lib/utils'

function EnquiryDialogContent({
  initialService = ENQUIRY_SERVICES[0],
  initialIndustry = ENQUIRY_INDUSTRIES[0],
  initialNotes = '',
  onClose,
}) {
  const shouldReduceMotion = useReducedMotion()
  const closeBtnRef = useRef(null)

  const [name, setName] = useState('')
  const [service, setService] = useState(() =>
    ENQUIRY_SERVICES.includes(initialService)
      ? initialService
      : ENQUIRY_SERVICES[0]
  )
  const [industry, setIndustry] = useState(() =>
    ENQUIRY_INDUSTRIES.includes(initialIndustry)
      ? initialIndustry
      : ENQUIRY_INDUSTRIES[0]
  )
  const [requirements, setRequirements] = useState(() => initialNotes || '')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    closeBtnRef.current?.focus()
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const formattedMessage = [
    'Hi SCALE team, I would like to request a quote / start a project:',
    name.trim() ? `• Name / Business: ${name.trim()}` : null,
    `• Service Needed: ${service}`,
    `• Industry Type: ${industry}`,
    requirements.trim()
      ? `• Project Requirement: ${requirements.trim()}`
      : '• Project Requirement: Looking to discuss scope & timeline.',
  ]
    .filter(Boolean)
    .join('\n')

  const whatsAppHref = buildWhatsAppUrl(formattedMessage)

  const handleSubmit = (e) => {
    e.preventDefault()
    window.open(whatsAppHref, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      data-lenis-prevent
      className="fixed inset-0 z-[80] bg-[#0E1F3A]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.96, y: 16 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: 10 }
        }
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[94vw] max-w-xl max-h-[90svh] overflow-y-auto rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-2xl my-auto"
      >
            {/* Header */}
            <div className="bg-[#1B3A63] text-white px-5 sm:px-7 py-5 flex items-start justify-between gap-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B705] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  START YOUR PROJECT
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="font-['Archivo_Black'] uppercase text-xl sm:text-2xl tracking-tight text-white mt-1"
                >
                  TELL US WHAT YOU NEED.
                </h2>
                <p className="text-xs sm:text-sm text-white/75 mt-1">
                  Share a short brief—we respond with a clear Requirement Doc
                  and timeline tailored to your scope.
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project enquiry modal"
                className="cursor-pointer shrink-0 h-11 w-11 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Enquiry Form (No Fixed Price Tiers) */}
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 space-y-4 sm:space-y-5"
            >
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#1B3A63] mb-1.5"
                >
                  Your Name / Business
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Mehta · Apex Dental Clinic"
                  className="w-full min-h-[44px] rounded-xl border border-[#D8CEBC] bg-white px-3.5 py-2.5 text-sm text-[#1B3A63] placeholder:text-slate-400 focus:border-[#1B3A63] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-bold uppercase tracking-wider text-[#1B3A63] mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#D8CEBC] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1B3A63] focus:border-[#1B3A63] focus:outline-none"
                >
                  {ENQUIRY_SERVICES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-industry"
                  className="block text-xs font-bold uppercase tracking-wider text-[#1B3A63] mb-1.5"
                >
                  Industry Type
                </label>
                <select
                  id="enquiry-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#D8CEBC] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1B3A63] focus:border-[#1B3A63] focus:outline-none"
                >
                  {ENQUIRY_INDUSTRIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#1B3A63] mb-1.5"
                >
                  Brief Project Requirement
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Describe your goals, key features (e.g. booking slots, admin panel, RSVP tracking), or target timeline..."
                  className="w-full rounded-xl border border-[#D8CEBC] bg-white px-3.5 py-2.5 text-sm text-[#1B3A63] placeholder:text-slate-400 focus:border-[#1B3A63] focus:outline-none resize-y"
                />
              </div>

              {submitted && (
                <div className="rounded-xl bg-[#1B3A63]/8 border border-[#1B3A63]/20 px-4 py-3 text-xs font-medium text-[#1B3A63]">
                  Opened WhatsApp with your structured project brief. If a popup
                  was blocked, click &ldquo;Copy Brief&rdquo; below or{' '}
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#B8252A] underline underline-offset-2"
                  >
                    launch WhatsApp directly
                  </a>
                  .
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="cursor-pointer flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B8252A] hover:bg-[#991B1F] text-white px-5 py-3 text-sm font-semibold transition-colors shadow-sm"
                >
                  <span>Send Project Brief on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1B3A63]/25 bg-white hover:bg-[#1B3A63]/5 text-[#1B3A63] px-4 py-3 text-xs font-semibold transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#B8252A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </form>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectEnquiryModal({
  isOpen,
  initialService = ENQUIRY_SERVICES[0],
  initialIndustry = ENQUIRY_INDUSTRIES[0],
  initialNotes = '',
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <EnquiryDialogContent
          key={`${initialService}-${initialIndustry}-${initialNotes}`}
          initialService={initialService}
          initialIndustry={initialIndustry}
          initialNotes={initialNotes}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}
