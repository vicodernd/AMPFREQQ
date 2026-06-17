import SectionHeading from './SectionHeading.jsx'
import { WindowsBadge, AppleBadge } from './Badges.jsx'

// TODO(content): confirm final price, included items and system requirements.
const INCLUDED = [
  'Full dub FX rack: echo, reverb, throws, sirens',
  '38 producer-made presets',
  'VST3 / AU / AAX + standalone app',
  'Free updates for v3',
  'Instant digital download',
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="Pricing"
          title="One price. Yours forever."
          sub="No subscription, no nags. Buy it once, dub forever."
        />

        <div className="reveal mt-12 flex justify-center">
          <div className="card relative w-full max-w-md overflow-hidden p-8 ring-1 ring-amber/30 shadow-[0_0_70px_-25px_rgba(240,168,48,0.5)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber/20 blur-3xl" />

            <div className="flex items-center justify-between">
              <span className="eyebrow">AmpFreQQ v3 · Full</span>
              <span className="rounded-full bg-dub-green/20 px-3 py-1 font-mono text-xs text-dub-neon">
                Save $40
              </span>
            </div>

            <div className="mt-6 flex items-end gap-2">
              <span className="font-display text-6xl font-bold tracking-tight">$89</span>
              <span className="mb-2 font-mono text-sm text-white/45 line-through">$129</span>
            </div>
            <p className="mt-1 text-sm text-white/55">One-time payment · lifetime license</p>

            <ul className="mt-7 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="mt-0.5 shrink-0 text-dub-neon" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#" className="btn-primary mt-8 w-full text-base">
              Get AmpFreQQ · $89
            </a>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-dub-green/25 bg-dub-green/8 px-4 py-3 text-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-dub-neon">
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
              </svg>
              <span className="text-sm font-medium text-white/85">60-day money-back guarantee</span>
            </div>

            {/* System requirements */}
            <div className="mt-6 border-t border-white/8 pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">System requirements</p>
              <div className="mt-3 flex items-center gap-3">
                <WindowsBadge />
                <AppleBadge />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/45">
                Windows 10+ (64-bit) · macOS 11+ (Intel &amp; Apple Silicon) · 4 GB RAM · VST3 / AU / AAX host or standalone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
