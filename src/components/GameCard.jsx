import { useState } from 'react';
import { cover } from '../data/games.js';

export default function GameCard({ game, index = 0 }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-acid-500/40 hover:shadow-card-hover"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Cover */}
      <div className="relative aspect-[460/215] overflow-hidden">
        {imgError ? (
          <FallbackArt title={game.title} />
        ) : (
          <img
            src={cover(game.appid)}
            alt={`${game.title} cover art`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}

        {/* gradient veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />

        {/* top row badges */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="clip-tag bg-ink-950/80 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-acid-400 backdrop-blur">
            {game.genre}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            <StarIcon className="h-3.5 w-3.5 text-acid-500" />
            {game.rating.toFixed(1)}
          </span>
        </div>

        {/* FREE flag */}
        <span className="absolute bottom-3 left-3 rounded-md bg-magenta-500 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white shadow-glow-magenta">
          Free
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-tight text-white transition-colors group-hover:text-acid-400">
          {game.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-white/55">{game.blurb}</p>

        <div className="mt-3 flex items-center gap-3 text-xs text-white/45">
          <span className="flex items-center gap-1.5">
            <PlayersIcon className="h-3.5 w-3.5" />
            {game.players}
          </span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span className="flex items-center gap-1.5">
            <DiskIcon className="h-3.5 w-3.5" />
            {game.size}
          </span>
        </div>

        <a
          href={game.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-acid-500/40 bg-acid-500/10 px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-acid-400 transition hover:bg-acid-500 hover:text-ink-950 hover:shadow-glow-acid"
        >
          <DownloadIcon className="h-4 w-4" />
          Get on {game.source}
        </a>
      </div>
    </article>
  );
}

function FallbackArt({ title }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900">
      <div className="absolute inset-0 bg-mesh opacity-60" />
      <span className="relative px-4 text-center font-display text-base font-semibold text-white/70">
        {title}
      </span>
    </div>
  );
}

function StarIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 6 21.4l1.4-6.8L2.3 9.9l6.9-.8L12 2z" />
    </svg>
  );
}
function PlayersIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" strokeLinecap="round" />
      <path d="M16 5.5a3 3 0 010 5.5M20.5 20c0-2.4-1.2-4.5-3-5.6" strokeLinecap="round" />
    </svg>
  );
}
function DiskIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 7l3-3h12l3 3v13a1 1 0 01-1 1H4a1 1 0 01-1-1V7z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}
function DownloadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
