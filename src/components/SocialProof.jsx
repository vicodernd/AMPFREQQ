import SectionHeading from './SectionHeading.jsx'

// TODO(content): replace with REAL testimonials, names, roles and avatars.
const TESTIMONIALS = [
  {
    quote:
      'The tape echo alone is worth it. I A/B’d it against my hardware unit and honestly couldn’t pick the plugin out. This is the real thing.',
    name: 'Marcus “Dread” Bennett',
    role: 'Dub engineer · Kingston',
  },
  {
    quote:
      'I built a whole EP of dub versions in a weekend. The siren and delay throws feel live, like riding a real desk.',
    name: 'Selecta Nia',
    role: 'Producer / Sound system operator',
  },
  {
    quote:
      'Finally a dub tool made by people who clearly know the culture. Nothing cheesy, just authentic weight and space.',
    name: 'Theo Lindqvist',
    role: 'Reggae beatmaker · Berlin',
  },
]

const STARS = '★★★★★'

export default function SocialProof() {
  return (
    <section id="reviews" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="The community"
          title="Trusted by the people who keep dub alive"
          sub="From Kingston studios to bedroom rigs worldwide, producers reach for AmpFreQQ when it has to sound right."
        />

        {/* Trust strip */}
        <div className="reveal mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ['12,000+', 'Producers using it'],
            ['4.9 / 5', 'Average rating'],
            ['38', 'Built-in presets'],
            ['60-day', 'Money-back guarantee'],
          ].map(([big, small]) => (
            <div key={small} className="card p-5 text-center">
              <div className="font-display text-2xl font-bold text-gold-gradient sm:text-3xl">{big}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/50">{small}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card reveal flex flex-col p-6">
              <div className="font-mono text-sm tracking-widest text-amber">{STARS}</div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-white/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/8 pt-4">
                {/* TODO(assets): drop real avatar images */}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-dub-green to-dub-deep font-display text-sm font-bold">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <div className="font-display text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Customer video gallery placeholder */}
        <div className="reveal mt-10">
          <p className="mb-4 text-center font-mono text-xs uppercase tracking-[0.25em] text-white/45">
            Customer videos
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="card group relative aspect-[9/12] overflow-hidden">
                {/* TODO(assets): replace with real customer/UGC clips */}
                <img src="/assets/producer.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 transition group-hover:opacity-60" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur transition group-hover:bg-amber group-hover:text-ink-900">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
