import { useEffect, useRef, useState } from 'react'
import DubEngine from '../lib/dubEngine.js'

/**
 * Interactive before/after dub player: the hero's primary conversion driver.
 * A real Web Audio engine plays a looping groove and toggles a dub FX chain
 * so visitors instantly HEAR the difference. Live VU bars react to the signal.
 *
 * TODO(assets): swap the synth in src/lib/dubEngine.js for real dry/dubbed
 * samples once you have them.
 */
export default function AudioPlayer() {
  const engineRef = useRef(null)
  const rafRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [dub, setDub] = useState(true)
  const [levels, setLevels] = useState(() => new Array(28).fill(0))

  useEffect(() => {
    engineRef.current = new DubEngine()
    return () => {
      cancelAnimationFrame(rafRef.current)
      engineRef.current?.dispose()
    }
  }, [])

  useEffect(() => {
    const tick = () => {
      const eng = engineRef.current
      if (eng) setLevels(eng.getLevels(28))
      rafRef.current = requestAnimationFrame(tick)
    }
    if (playing) rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing])

  const togglePlay = async () => {
    const eng = engineRef.current
    if (!playing) {
      eng.setDub(dub)
      await eng.start()
      setPlaying(true)
    } else {
      eng.stop()
      setPlaying(false)
      setLevels(new Array(28).fill(0))
    }
  }

  const switchMode = (toDub) => {
    setDub(toDub)
    engineRef.current?.setDub(toDub)
  }

  return (
    <div className="card relative overflow-hidden p-5 sm:p-7">
      {/* glow accent */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500 ${
          dub ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          boxShadow: 'inset 0 0 60px -20px rgba(57,217,138,0.5)',
        }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
          <span className={`h-2 w-2 rounded-full ${playing ? 'bg-dub-neon animate-glow-pulse' : 'bg-white/30'}`} />
          {playing ? 'Live' : 'Idle'}
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
          Before / After
        </span>
      </div>

      {/* Visualizer */}
      <div className="relative mt-4 flex h-32 items-end justify-center gap-[3px] rounded-xl border border-white/8 bg-ink-900/70 px-3 py-3 sm:h-40">
        {levels.map((v, i) => {
          const h = Math.max(4, v * 100)
          return (
            <span
              key={i}
              className="w-full max-w-[10px] flex-1 rounded-sm transition-[height] duration-75"
              style={{
                height: `${h}%`,
                background: dub
                  ? 'linear-gradient(180deg,#39d98a,#1f7a4d)'
                  : 'linear-gradient(180deg,#ffc15e,#b9781d)',
                opacity: playing ? 0.55 + v * 0.45 : 0.25,
              }}
            />
          )
        })}
        {!playing && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
              Press play to hear it
            </span>
          </div>
        )}
      </div>

      {/* Dry / Dubbed toggle */}
      <div className="relative mt-5 grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-ink-900/80 p-1">
        <span
          className="absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-r transition-transform duration-300 ease-out"
          style={{
            transform: dub ? 'translateX(calc(100% + 0.5rem))' : 'translateX(0)',
            backgroundImage: dub
              ? 'linear-gradient(90deg,#1f7a4d,#39d98a)'
              : 'linear-gradient(90deg,#b9781d,#f0a830)',
          }}
        />
        <button
          onClick={() => switchMode(false)}
          className={`relative z-10 rounded-full py-2.5 font-display text-sm font-semibold transition-colors ${
            !dub ? 'text-ink-900' : 'text-white/55'
          }`}
        >
          Dry track
        </button>
        <button
          onClick={() => switchMode(true)}
          className={`relative z-10 rounded-full py-2.5 font-display text-sm font-semibold transition-colors ${
            dub ? 'text-ink-900' : 'text-white/55'
          }`}
        >
          Dubbed ✦
        </button>
      </div>

      {/* Transport */}
      <div className="relative mt-5 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="btn-primary flex-1 !py-3"
          aria-pressed={playing}
        >
          {playing ? (
            <>
              <PauseIcon /> Pause
            </>
          ) : (
            <>
              <PlayIcon /> Play demo
            </>
          )}
        </button>
        <button
          onClick={() => engineRef.current?.throwEcho()}
          disabled={!playing}
          title="Fire a delay throw"
          className="btn-ghost !px-5 !py-3 disabled:opacity-40"
        >
          Echo throw
        </button>
      </div>

      <p className="relative mt-3 text-center font-mono text-[11px] text-white/35">
        Real-time synth demo · no plugins required
      </p>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
    </svg>
  )
}
