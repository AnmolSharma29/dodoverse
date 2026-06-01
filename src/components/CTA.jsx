import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function CTA() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800/60 px-6 py-14 text-center sm:px-12 lg:py-20">
          {/* glow field */}
          <div className="pointer-events-none absolute inset-0 bg-mesh" />
          <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" />
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-acid-500/15 blur-[110px]" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ready to <span className="text-gradient">play?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
              Thousands of free PC games are one click away. No fees, no fuss — just dive into the
              Dodoverse and start downloading.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/games"
                className="group inline-flex items-center gap-2 rounded-xl bg-acid-500 px-8 py-4 font-display text-base font-bold uppercase tracking-wider text-ink-950 shadow-glow-acid transition hover:bg-acid-400"
              >
                Browse the library
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
