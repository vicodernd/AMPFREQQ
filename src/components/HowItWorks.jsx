import SectionHeading from './SectionHeading.jsx'

const STEPS = [
  {
    n: '01',
    title: 'Load your track',
    copy: 'Drag in any stem, loop or full mix: WAV, AIFF or MP3. AmpFreQQ reads the tempo automatically.',
  },
  {
    n: '02',
    title: 'Shape the dub',
    copy: 'Dial in echo, reverb and filter rides, or grab a preset and tweak. Everything responds in real time.',
  },
  {
    n: '03',
    title: 'Export',
    copy: 'Bounce a finished dub or print the FX as audio. Render in seconds, ready for the mixdown.',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="How it works"
          title="Three steps to a sound-system mix"
          sub="Deep enough for engineers, simple enough that your first dub takes minutes, not a weekend."
        />

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent md:block" />
          {STEPS.map((s) => (
            <div key={s.n} className="reveal relative text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-amber/30 bg-ink-800 font-display text-xl font-bold text-amber shadow-[0_0_30px_-8px_rgba(240,168,48,0.6)]">
                {s.n}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/60">{s.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
