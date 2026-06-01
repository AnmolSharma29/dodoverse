import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { EMAIL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../config.js';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/60">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo variant="full" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              Dodoverse is a discovery hub for free PC games. We don't host any files — we point you
              to official, legal sources so you can download and play with confidence.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/" className="text-white/55 transition hover:text-acid-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/games" className="text-white/55 transition hover:text-acid-400">
                  All Games
                </Link>
              </li>
              <li>
                <Link to="/games" className="text-white/55 transition hover:text-acid-400">
                  Featured Titles
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-2.5 text-white/55 transition hover:text-acid-400"
                >
                  <MailIcon className="h-4 w-4" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-white/55 transition hover:text-magenta-400"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Dodoverse. All rights reserved.
          </p>
          <p className="max-w-xl text-xs text-white/35">
            Dodoverse only links to official and legal free-to-play sources. All game titles, logos
            and artwork are property of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
