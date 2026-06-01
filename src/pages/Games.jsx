import { useMemo, useState } from 'react';
import { games, categories } from '../data/games.js';
import GameCard from '../components/GameCard.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Games() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      const matchesCat = active === 'All' || g.genre === active;
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.blurb.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [active, query]);

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-mesh" />
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-60" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <Reveal>
            <p className="font-display text-sm uppercase tracking-[0.25em] text-magenta-400">
              The full library
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              Game <span className="text-gradient">library</span>
            </h1>
            <p className="mt-4 max-w-xl text-white/60">
              Browse every free PC game we've indexed. Filter by genre or search for a title, then
              jump straight to the official download.
            </p>
          </Reveal>

          {/* Search */}
          <Reveal delay={120}>
            <div className="relative mt-8 max-w-md">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search games, genres..."
                className="w-full rounded-xl border border-white/10 bg-ink-800/70 py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/40 outline-hidden transition focus:border-acid-500/60 focus:shadow-glow-acid"
              />
            </div>
          </Reveal>

          {/* Category pills */}
          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {categories.map((cat) => {
                const selected = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={[
                      'rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider transition',
                      selected
                        ? 'border-acid-500 bg-acid-500 text-ink-950 shadow-glow-acid'
                        : 'border-white/12 bg-ink-800/40 text-white/60 hover:border-white/30 hover:text-white',
                    ].join(' ')}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-white/50">
            Showing <span className="font-semibold text-white">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'game' : 'games'}
            {active !== 'All' && (
              <>
                {' '}
                in <span className="text-acid-400">{active}</span>
              </>
            )}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((game, i) => (
              <GameCard key={game.id} game={game} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            onReset={() => {
              setActive('All');
              setQuery('');
            }}
          />
        )}
      </section>
    </>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-ink-800 text-3xl">
        🕹️
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-white">No games found</h3>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Nothing matched your search. Try a different keyword or clear the filters.
      </p>
      <button
        onClick={onReset}
        className="mt-6 rounded-xl border border-acid-500/40 bg-acid-500/10 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-acid-400 transition hover:bg-acid-500 hover:text-ink-950"
      >
        Reset filters
      </button>
    </div>
  );
}

function SearchIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}
