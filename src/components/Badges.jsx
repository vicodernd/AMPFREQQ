function Badge({ children, label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-3 py-2 font-display text-sm font-medium text-white/80">
      {children}
      {label}
    </span>
  )
}

export function WindowsBadge() {
  return (
    <Badge label="Windows">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-amber">
        <path d="M3 5.5 10.5 4.4v7.1H3zM11.5 4.3 21 3v8.5h-9.5zM3 12.5h7.5v7.1L3 18.5zM11.5 12.5H21V21l-9.5-1.3z" />
      </svg>
    </Badge>
  )
}

export function AppleBadge() {
  return (
    <Badge label="macOS">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-amber">
        <path d="M17.05 12.54c-.02-2.05 1.68-3.04 1.76-3.09-.96-1.4-2.45-1.6-2.98-1.62-1.27-.13-2.48.75-3.12.75-.64 0-1.64-.73-2.7-.71-1.39.02-2.67.81-3.38 2.05-1.44 2.5-.37 6.2 1.04 8.23.69.99 1.51 2.1 2.58 2.06 1.04-.04 1.43-.67 2.69-.67 1.25 0 1.61.67 2.7.65 1.11-.02 1.82-1.01 2.5-2 .79-1.15 1.11-2.26 1.13-2.32-.02-.01-2.17-.83-2.2-3.29zM15.0 6.66c.57-.69.95-1.65.85-2.6-.82.03-1.81.55-2.4 1.23-.53.61-.99 1.58-.87 2.51.91.07 1.85-.46 2.42-1.14z" />
      </svg>
    </Badge>
  )
}
