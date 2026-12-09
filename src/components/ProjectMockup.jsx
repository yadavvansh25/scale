import {
  Activity,
  CalendarCheck,
  Croissant,
  Dumbbell,
  GraduationCap,
  Heart,
  Hotel,
  Scissors,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react'

export default function ProjectMockup({ project, size = 'card' }) {
  const accent = project.accentColor
  const isModal = size === 'modal'

  switch (project.uiType) {
    case 'hotel':
      return (
        <div className="w-full rounded-xl border border-white/15 bg-[#12191E] p-3 text-white shadow-lg space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <Hotel className="w-3 h-3" aria-hidden="true" />
              Suite Concierge
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-medium">
              Goa · Coorg
            </span>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 flex items-center justify-between">
            <div>
              <div className="text-[9px] text-white/60">Manor Pool Villa</div>
              <div className="font-heading text-xs font-bold text-white mt-0.5">
                28–30 Dec · 2 Nights
              </div>
            </div>
            <span
              className="px-2.5 py-1 rounded text-[9px] font-bold text-[#111827]"
              style={{ backgroundColor: accent }}
            >
              Reserve
            </span>
          </div>
          {isModal && (
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded bg-white/5 p-2 text-white/80">Check-in: 2:00 PM</div>
              <div className="rounded bg-white/5 p-2 text-white/80">Direct Rate Saved 18%</div>
            </div>
          )}
        </div>
      )

    case 'campus':
      return (
        <div className="w-full rounded-xl border border-white/15 bg-[#122847] p-3 text-white shadow-lg space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Campus Explorer
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-medium">
              Admissions 2026
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/10 p-2">
              <div className="text-[9px] text-white/70">Virtual Labs</div>
              <div className="font-heading text-xs font-bold text-white mt-0.5">14 Tours</div>
            </div>
            <div className="rounded-lg bg-white/10 p-2">
              <div className="text-[9px] text-white/70">Apply Funnel</div>
              <div className="font-heading text-xs font-bold mt-0.5" style={{ color: accent }}>
                3-Step Live
              </div>
            </div>
          </div>
          {isModal && (
            <div className="rounded bg-white/5 px-2.5 py-1.5 text-[10px] text-white/85 flex justify-between">
              <span>Scholarships &amp; Aid Portal</span>
              <span style={{ color: accent }}>Active →</span>
            </div>
          )}
        </div>
      )

    case 'healthtech':
      return (
        <div className="w-full rounded-xl border border-white/10 bg-[#080D1A] p-3 text-white shadow-lg space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <Activity className="w-3 h-3" aria-hidden="true" />
              Biometric Sync
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
              Dr. Slot Live
            </span>
          </div>
          <div className="flex items-end justify-between rounded-lg bg-white/5 px-2.5 py-2">
            <div>
              <div className="text-[9px] text-slate-400">Recovery Index</div>
              <div className="font-heading text-base font-extrabold text-white">
                94 <span className="text-[10px] font-semibold" style={{ color: accent }}>Optimal</span>
              </div>
            </div>
            <div className="flex items-end gap-1 h-7" aria-hidden="true">
              {[42, 65, 55, 86, 72, 94].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}%`, backgroundColor: accent }}
                  className="w-1.5 rounded-t opacity-90"
                />
              ))}
            </div>
          </div>
          {isModal && (
            <div className="rounded bg-white/5 px-2.5 py-1.5 text-[10px] text-slate-300 flex justify-between">
              <span>Next Tele-Consult</span>
              <span className="font-semibold text-white">Today · 4:30 PM</span>
            </div>
          )}
        </div>
      )

    case 'dining':
      return (
        <div className="w-full rounded-xl border border-[#E8D5B7]/25 bg-[#2B100F] p-3 text-[#E8D5B7] shadow-lg space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <UtensilsCrossed className="w-3 h-3" aria-hidden="true" />
              Tasting Menu
            </span>
            <span className="text-[9px] bg-[#E8D5B7]/15 px-2 py-0.5 rounded">Mumbai</span>
          </div>
          <div className="space-y-1 text-[10px]">
            <div className="flex justify-between rounded bg-black/25 px-2.5 py-1.5">
              <span className="text-white/90">10-Course Chef&apos;s Table</span>
              <span className="font-bold" style={{ color: accent }}>8:00 PM</span>
            </div>
            <div className="flex justify-between rounded bg-black/25 px-2.5 py-1.5">
              <span className="text-white/90">Botanical Pairing</span>
              <span className="font-semibold text-emerald-300">2 Tables Left</span>
            </div>
          </div>
        </div>
      )

    case 'fitness':
      return (
        <div className="w-full rounded-xl border border-white/10 bg-[#0D0D10] p-3 text-white shadow-lg space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider" style={{ color: accent }}>
              <Dumbbell className="w-3.5 h-3.5" aria-hidden="true" />
              Forge Live
            </span>
            <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-semibold">
              18 Spots
            </span>
          </div>
          <div className="rounded-lg bg-white/5 p-2.5 flex items-center justify-between">
            <div>
              <div className="text-[9px] text-zinc-400">6:30 PM · Strength HIIT</div>
              <div className="font-heading text-xs font-bold text-white mt-0.5">
                Coach Vikram · Koramangala
              </div>
            </div>
            <span
              className="px-2.5 py-1 rounded text-[9px] font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              Book Pass
            </span>
          </div>
        </div>
      )

    case 'salon':
      return (
        <div className="w-full rounded-xl border border-[#5C2D16]/15 bg-white p-3 text-[#5C2D16] shadow-md space-y-2">
          <div className="flex items-center justify-between border-b border-[#5C2D16]/10 pb-1.5 text-[10px]">
            <span className="inline-flex items-center gap-1 font-bold">
              <Scissors className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
              Stylist Booking
            </span>
            <span className="text-[9px] font-semibold text-[#5C2D16]/70">0.6s Load</span>
          </div>
          <div className="space-y-1 text-[10px] font-semibold">
            <div className="flex justify-between rounded bg-[#FAF8F5] px-2.5 py-1.5">
              <span>Signature Balayage &amp; Cut</span>
              <span className="text-[#B8252A]">Book →</span>
            </div>
            <div className="flex justify-between rounded bg-[#FAF8F5] px-2.5 py-1.5">
              <span>Bridal Atelier Suite</span>
              <span className="text-[#B8252A]">Book →</span>
            </div>
          </div>
        </div>
      )

    case 'ecommerce':
      return (
        <div className="w-full rounded-xl border border-white/15 bg-[#071521] p-3 text-white shadow-lg space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <ShoppingBag className="w-3 h-3" aria-hidden="true" />
              3D Product Config
            </span>
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-semibold">
              Razorpay
            </span>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 flex items-center justify-between">
            <div>
              <div className="text-[9px] text-slate-300">Edition Matte Slate</div>
              <div className="font-heading text-xs font-bold text-white mt-0.5">
                ₹14,990 · Express Ship
              </div>
            </div>
            <span
              className="px-2.5 py-1 rounded text-[9px] font-bold text-[#0F2537]"
              style={{ backgroundColor: accent }}
            >
              Buy Now
            </span>
          </div>
        </div>
      )

    case 'bakery':
      return (
        <div className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#3D1D0D] p-3 text-white shadow-lg space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <Croissant className="w-3 h-3" aria-hidden="true" />
              Patisserie Menu
            </span>
            <span className="text-[9px] bg-amber-500/20 text-amber-200 px-2 py-0.5 rounded">
              30m Dispatch
            </span>
          </div>
          <div className="space-y-1 text-[10px]">
            <div className="flex justify-between rounded bg-black/25 px-2.5 py-1.5">
              <span>70% Belgian Truffle Box</span>
              <span className="font-bold" style={{ color: accent }}>₹1,250</span>
            </div>
            <div className="flex justify-between rounded bg-black/25 px-2.5 py-1.5">
              <span>Hazelnut Praline Tart</span>
              <span className="font-semibold text-emerald-300">In Stock</span>
            </div>
          </div>
        </div>
      )

    case 'saas':
      return (
        <div className="w-full rounded-xl border border-white/15 bg-[#0F172A] p-3 text-white shadow-lg space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <CalendarCheck className="w-3 h-3" aria-hidden="true" />
              SlotSync Calendar
            </span>
            <span className="text-[9px] bg-indigo-500/25 text-indigo-200 px-2 py-0.5 rounded">
              WhatsApp Alert
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-semibold">
            <div className="rounded bg-white/10 py-1.5 text-white/80">10:00 AM</div>
            <div className="rounded py-1.5 text-white" style={{ backgroundColor: accent }}>
              11:30 AM
            </div>
            <div className="rounded bg-white/10 py-1.5 text-white/80">02:00 PM</div>
          </div>
          <div className="text-[9px] text-slate-300 flex justify-between pt-0.5">
            <span>Auto-Reminders On</span>
            <span className="text-emerald-400 font-semibold">-70% No-Shows</span>
          </div>
        </div>
      )

    case 'wedding':
    default:
      return (
        <div className="w-full rounded-xl border border-[#F2B705]/30 bg-[#5E1014] p-3 text-[#FAF8F5] shadow-lg space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: accent }}>
              <Heart className="w-3 h-3" aria-hidden="true" />
              Udaipur Royal Invite
            </span>
            <span className="text-[9px] bg-[#F2B705]/20 text-[#F2B705] px-2 py-0.5 rounded font-semibold">
              Live RSVP
            </span>
          </div>
          <div className="rounded-lg bg-black/25 p-2.5 text-center border border-[#F2B705]/20">
            <div className="font-['Playfair_Display'] italic text-sm font-bold text-[#F2B705]">
              Aarav &amp; Ananya
            </div>
            <div className="text-[9px] text-white/80 mt-0.5">
              Haldi · Sangeet · Royal Baraat · 420+ Guests
            </div>
          </div>
        </div>
      )
  }
}
