import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'

// TODO(assets): replace these placeholders with real demo videos + captions.
const THUMBS = [
  { title: 'Dub delay throws', tag: '0:42' },
  { title: 'Spring reverb crash', tag: '1:15' },
  { title: 'Live siren ride', tag: '0:58' },
]

export default function DemoVideo() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="demos" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="See it · Hear it"
          title="Watch a producer build a dub in real time"
          sub="From a flat two-track to a full sound-system mix. No manual required."
        />

        {/* Featured 16:9 video */}
        <div className="reveal mt-12">
          <div className="group relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
            {playing ? (
              // TODO(assets): drop a real walkthrough mp4 here.
              <video className="h-full w-full object-cover" src="/assets/hero-loop.mp4" autoPlay controls loop playsInline />
            ) : (
              <>
                <img src="/assets/producer.png" alt="Producer using AmpFreQQ v3" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                <button
                  onClick={() => setPlaying(true)}
                  className="absolute inset-0 grid place-items-center"
                  aria-label="Play demo video"
                >
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-amber/90 text-ink-900 shadow-[0_0_50px_-5px_rgba(240,168,48,0.8)] transition-transform duration-300 group-hover:scale-110">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                  <p className="font-display text-lg font-semibold">Full walkthrough · “One Drop” session</p>
                  <span className="font-mono text-sm text-white/60">4:21</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Smaller demo thumbnails */}
        <div className="reveal mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {THUMBS.map((t) => (
            <button
              key={t.title}
              onClick={() => setPlaying(true)}
              className="card group relative aspect-video overflow-hidden text-left"
            >
              <img src="/assets/hero-still.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50 transition group-hover:opacity-70 group-hover:scale-105 duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
              <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
                <span className="font-display text-sm font-semibold">{t.title}</span>
                <span className="font-mono text-xs text-amber-glow">{t.tag}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
