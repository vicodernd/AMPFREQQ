import SectionHeading from './SectionHeading.jsx'

// TODO(content): refine FX names/copy to match the shipping feature set.
const FEATURES = [
  {
    name: 'Tape Echo',
    copy: 'Saturated, wow-and-flutter delays modeled on classic reel-to-reel units.',
    icon: TapeIcon,
  },
  {
    name: 'Spring Reverb',
    copy: 'That unmistakable boing. Splash a snare or drench the whole mix.',
    icon: SpringIcon,
  },
  {
    name: 'Delay Throws',
    copy: 'Punch-in echoes on any word or hit, with tempo-locked feedback.',
    icon: ThrowIcon,
  },
  {
    name: 'EQ Sweeps',
    copy: 'Hands-on high-pass and resonant filter rides for live dub motion.',
    icon: EqIcon,
  },
  {
    name: 'Dub Sirens',
    copy: 'Authentic analog sirens and horns to cut through any sound system.',
    icon: SirenIcon,
  },
  {
    name: 'Live Mixing',
    copy: 'Automate every move in real time and capture the perfect take.',
    icon: MixIcon,
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The FX rack"
          title="Every tool the dub masters used, in one window"
          sub="No outboard gear, no guesswork. Just the sounds that built the genre, tuned for modern producers."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <div
                key={f.name}
                className="card reveal group p-6 hover:border-amber/40 hover:bg-white/[0.05] hover:-translate-y-1"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber/12 text-amber transition-colors group-hover:bg-amber group-hover:text-ink-900">
                  <Icon />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{f.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.copy}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* Icon placeholders (line-style, swap freely) */
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
function TapeIcon() { return <svg {...base}><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2.2" /><circle cx="16" cy="12" r="2.2" /><path d="M8 17h8" /></svg> }
function SpringIcon() { return <svg {...base}><path d="M4 12c2-3 4 3 6 0s4 3 6 0 4 3 4 0" /><path d="M3 6v12M21 6v12" /></svg> }
function ThrowIcon() { return <svg {...base}><path d="M4 12h3l2-6 4 12 2-6h5" /></svg> }
function EqIcon() { return <svg {...base}><path d="M6 4v16M12 4v16M18 4v16" /><circle cx="6" cy="9" r="1.6" /><circle cx="12" cy="14" r="1.6" /><circle cx="18" cy="8" r="1.6" /></svg> }
function SirenIcon() { return <svg {...base}><path d="M5 18a7 7 0 0 1 14 0z" /><path d="M12 5v3M4 18h16M18 8l1.5-1.5M6 8 4.5 6.5" /></svg> }
function MixIcon() { return <svg {...base}><path d="M8 4v16M16 4v16" /><circle cx="8" cy="10" r="2" /><circle cx="16" cy="15" r="2" /></svg> }
