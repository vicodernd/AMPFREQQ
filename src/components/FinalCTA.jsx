export default function FinalCTA() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl border border-amber/20 bg-gradient-to-br from-ink-700 to-ink-900 px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-dub-green/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-amber/20 blur-3xl" />

          <h2 className="relative font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Your next track is one <span className="text-gold-gradient">dub</span> away.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/65">
            Download AmpFreQQ v3, drop in a track, and hear the sound system in
            minutes. Backed by a 60-day guarantee, completely risk-free.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#pricing" className="btn-primary text-base">
              Get AmpFreQQ · $89
            </a>
            <a href="#demos" className="btn-ghost text-base">
              Hear the demo again
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
