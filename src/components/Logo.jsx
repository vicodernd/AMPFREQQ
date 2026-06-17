// Placeholder logo mark. TODO(assets): swap for the real AmpFreQQ logo.
export default function Logo({ className = '' }) {
  return (
    <span
      className={`grid place-items-center rounded-lg bg-gradient-to-br from-amber to-amber-deep ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none" stroke="#0a0c0b" strokeWidth="2.4" strokeLinecap="round">
        <path d="M3 15 q3-9 5 0 t5 0 t5-9" />
      </svg>
    </span>
  )
}
