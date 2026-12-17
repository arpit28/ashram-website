type DecorProps = { className?: string };

export function Lotus({ className = "" }: DecorProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 44c0-10 4-18 0-26-4 8 0 16 0 26ZM32 44c-6-8-14-11-22-9 4 8 14 12 22 9ZM32 44c6-8 14-11 22-9-4 8-14 12-22 9ZM32 44c-9-5-17-14-17-24 8 2 15 11 17 24ZM32 44c9-5 17-14 17-24-8 2-15 11-17 24Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M10 48c14 6 30 6 44 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Flute({ className = "" }: DecorProps) {
  return (
    <svg viewBox="0 0 120 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="9" width="112" height="6" rx="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="42" cy="12" r="1.6" fill="currentColor" />
      <circle cx="52" cy="12" r="1.6" fill="currentColor" />
      <circle cx="62" cy="12" r="1.6" fill="currentColor" />
      <circle cx="72" cy="12" r="1.6" fill="currentColor" />
      <circle cx="82" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Diya({ className = "" }: DecorProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M18 40c0 6 6.5 10 14 10s14-4 14-10H18Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path
        d="M32 36c-4-5-4-9 0-14 4 5 4 9 0 14Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M14 44h36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function PeacockFeather({ className = "" }: DecorProps) {
  return (
    <svg viewBox="0 0 64 96" fill="none" className={className} aria-hidden="true">
      <path d="M32 4v88" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="24" rx="12" ry="20" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="24" rx="5" ry="9" stroke="currentColor" strokeWidth="1" />
      <path d="M20 48c4 6 16 6 24 0M16 60c6 8 26 8 32 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function OmDivider({ className = "" }: DecorProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/50" />
      <Lotus className="h-8 w-8 text-gold-500" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/50" />
    </div>
  );
}
