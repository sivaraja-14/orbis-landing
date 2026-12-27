export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle
          cx="16"
          cy="16"
          r="11.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="54 20"
          transform="rotate(-50 16 16)"
        />
        <circle cx="16" cy="16" r="4.2" fill="var(--lime)" />
        <circle cx="25.6" cy="9.4" r="2.4" fill="currentColor" />
      </svg>
      <span className="logo-word">orbis</span>
    </span>
  )
}
