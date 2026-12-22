export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="#14532d" />
      <circle cx="20" cy="20" r="11" fill="#f0b310" />
      <circle cx="16" cy="17" r="1.6" fill="#14532d" />
      <circle cx="23" cy="16.6" r="1.4" fill="#14532d" />
      <circle cx="19.4" cy="23" r="1.5" fill="#14532d" />
      <circle cx="25" cy="23.4" r="1.2" fill="#14532d" />
      <circle cx="14.6" cy="22.6" r="1.1" fill="#14532d" />
    </svg>
  )
}
