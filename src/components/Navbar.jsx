import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { INSTAGRAM_URL } from '../config.js';

const links = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [location.pathname]);

  // Add a stronger backdrop once the user scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    [
      'relative font-display text-sm uppercase tracking-wider transition-colors duration-200',
      'after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-acid-500 after:transition-all after:duration-300',
      isActive
        ? 'text-acid-500 after:w-full'
        : 'text-white/70 hover:text-white after:w-0 hover:after:w-full',
    ].join(' ');

  return (
    <header
      className={[
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dodoverse on Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/70 transition hover:border-magenta-500/60 hover:text-magenta-400"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <Link
            to="/games"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-acid-500 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-ink-950 shadow-glow-acid transition hover:bg-acid-400"
          >
            Browse Games
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-current transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={[
          'overflow-hidden border-t border-white/10 bg-ink-900/95 backdrop-blur-xl transition-all duration-300 md:hidden',
          open ? 'max-h-80' : 'max-h-0 border-t-transparent',
        ].join(' ')}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 font-display text-sm uppercase tracking-wider ${
                  isActive ? 'bg-white/5 text-acid-500' : 'text-white/80'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-2 flex items-center gap-3">
            <Link
              to="/games"
              className="flex-1 rounded-xl bg-acid-500 px-5 py-3 text-center font-display text-sm font-semibold uppercase tracking-wider text-ink-950"
            >
              Browse Games
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dodoverse on Instagram"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-magenta-400"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ArrowIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
