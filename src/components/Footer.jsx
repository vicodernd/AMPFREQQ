import Logo from './Logo.jsx'

const COLS = [
  { title: 'Product', links: ['Features', 'Demos', 'Pricing', 'What’s new'] },
  { title: 'Support', links: ['Docs', 'System requirements', 'Contact', 'Refunds'] },
  { title: 'Company', links: ['About', 'Blog', 'Affiliates', 'Press'] },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink-900/80">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-display text-lg font-bold">
                AmpFreQQ <span className="text-amber">v3</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              The digital dub station. Authentic Jamaican sound-system FX for
              modern producers, on Windows &amp; Mac.
            </p>
            <div className="mt-5 flex gap-3">
              {/* TODO(assets): real social links */}
              {['IG', 'YT', 'X', 'TT'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-xs font-medium text-white/60 transition hover:border-amber/50 hover:text-amber"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold text-white/85">{col.title}</h4>
              <ul className="mt-2 space-y-1">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="inline-flex min-h-[40px] items-center text-sm text-white/50 transition hover:text-amber">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-white/40">
            © {new Date().getFullYear()} AmpFreQQ. All rights reserved.
          </p>
          <p className="font-mono text-xs text-white/40">
            Made for the sound system · Respect to the originators
          </p>
        </div>
      </div>
    </footer>
  )
}
