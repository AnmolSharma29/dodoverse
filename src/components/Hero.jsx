import { Link } from 'react-router-dom';
import { cover, featuredGames } from '../data/games.js';

export default function Hero() {
  const floats = featuredGames.slice(0, 3);

  return (
    <section className="relative overflow-hidden">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-acid-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
        {/* Copy */}
        <div className="max-w-xl">
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-acid-500/30 bg-acid-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-acid-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-acid-500" />
            </span>
            New drops every week
          </div>

          <h1
            className="mt-6 animate-fade-up font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Enter the
            <br />
            <span className="text-gradient">Dodoverse</span>
          </h1>

          <p
            className="mt-6 animate-fade-up text-lg leading-relaxed text-white/65"
            style={{ animationDelay: '160ms' }}
          >
            Your portal to the best{' '}
            <span className="font-semibold text-white">free PC games</span> on the planet. We
            curate verified external download links so you spend less time searching and more time
            playing — zero cost, pure play.
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              to="/games"
              className="group inline-flex items-center gap-2 rounded-xl bg-acid-500 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-ink-950 shadow-glow-acid transition hover:bg-acid-400"
            >
              Explore Games
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <a
              href="#featured"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:border-volt-400/60 hover:text-volt-300"
            >
              See what's hot
            </a>
          </div>

          {/* mini stats */}
          <div
            className="mt-12 flex animate-fade-up items-center gap-8"
            style={{ animationDelay: '320ms' }}
          >
            <MiniStat value="2,500+" label="Free games" />
            <span className="h-10 w-px bg-white/10" />
            <MiniStat value="100%" label="No cost" />
            <span className="h-10 w-px bg-white/10" />
            <MiniStat value="5M+" label="Downloads" />
          </div>
        </div>

        {/* Floating cover cluster */}
        <div className="relative hidden h-[460px] lg:block">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-magenta-500/15 blur-[90px]" />

          <FloatCard game={floats[0]} className="left-2 top-6 w-64 rotate-[-7deg] animate-float" delay="0s" tint="acid" />
          <FloatCard game={floats[1]} className="right-0 top-28 w-60 rotate-[6deg] animate-float-slow" delay="0.8s" tint="magenta" />
          <FloatCard game={floats[2]} className="bottom-2 left-20 w-56 rotate-[3deg] animate-float" delay="1.6s" tint="volt" />

          {/* floating glyphs */}
          <div className="absolute right-8 top-2 h-12 w-12 animate-float-slow rounded-xl border border-volt-400/40 bg-volt-500/5" style={{ animationDelay: '0.4s' }} />
          <div className="absolute bottom-6 right-16 h-8 w-8 animate-float rounded-full border border-acid-500/40 bg-acid-500/5" style={{ animationDelay: '1.2s' }} />
        </div>
      </div>
    </section>
  );
}

function MiniStat({ value, label }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider text-white/45">{label}</div>
    </div>
  );
}

function FloatCard({ game, className = '', delay = '0s', tint = 'acid' }) {
  const ring = {
    acid: 'shadow-glow-acid border-acid-500/30',
    magenta: 'shadow-glow-magenta border-magenta-500/30',
    volt: 'shadow-glow-volt border-volt-400/30',
  }[tint];

  return (
    <div
      style={{ animationDelay: delay }}
      className={`absolute overflow-hidden rounded-2xl border bg-ink-800 ${ring} ${className}`}
    >
      <img
        src={cover(game.appid)}
        alt={game.title}
        loading="lazy"
        className="aspect-[460/215] w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <span className="truncate font-display text-sm font-semibold text-white">{game.title}</span>
        <span className="shrink-0 rounded-sm bg-magenta-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
          Free
        </span>
      </div>
    </div>
  );
}
