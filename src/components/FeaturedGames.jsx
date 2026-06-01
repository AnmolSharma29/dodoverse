import { Link } from 'react-router-dom';
import { featuredGames } from '../data/games.js';
import GameCard from './GameCard.jsx';
import Reveal from './Reveal.jsx';

export default function FeaturedGames() {
  return (
    <section id="featured" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <div>
            <p className="font-display text-sm uppercase tracking-[0.25em] text-magenta-400">
              Hot right now
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Featured <span className="text-acid-500 text-glow-acid">games</span>
            </h2>
            <p className="mt-3 max-w-md text-white/55">
              Hand-picked free titles the community is downloading the most this week.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Link
            to="/games"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:border-acid-500/60 hover:text-acid-400"
          >
            View all games
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredGames.map((game, i) => (
          <Reveal key={game.id} delay={i * 70}>
            <GameCard game={game} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
