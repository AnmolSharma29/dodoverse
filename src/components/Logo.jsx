import { Link } from 'react-router-dom';
import logoMark from '../assets/dodoverse-mark.png';
import logoFull from '../assets/dodoverse-logo.png';

export default function Logo({ className = '', variant = 'mark' }) {
  // Full lockup (mark + wordmark + tagline) — used in the footer where there's room.
  if (variant === 'full') {
    return (
      <Link
        to="/"
        className={`inline-flex items-center ${className}`}
        aria-label="Dodoverse home"
      >
        <img
          src={logoFull}
          alt="Dodoverse — Gaming Beyond Limits"
          className="h-20 w-auto sm:h-24"
        />
      </Link>
    );
  }

  // Compact lockup — the brand "D" mark beside the wordmark, for the navbar.
  return (
    <Link
      to="/"
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="Dodoverse home"
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <img
          src={logoMark}
          alt=""
          className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-[8deg]"
        />
        <span className="absolute inset-0 -z-10 rounded-full bg-brand-500/25 blur-md" />
      </span>
      <span className="font-display text-xl font-bold tracking-wide">
        <span className="text-white">DODO</span>
        <span className="text-brand-400 text-glow-brand">VERSE</span>
      </span>
    </Link>
  );
}
