import { Link } from 'react-router-dom';
import { genreTiles } from '../data/games.js';
import Reveal from './Reveal.jsx';

const accentMap = {
  acid: 'hover:border-acid-500/60 hover:shadow-glow-acid group-hover:text-acid-400',
  magenta: 'hover:border-magenta-500/60 hover:shadow-glow-magenta group-hover:text-magenta-400',
  volt: 'hover:border-volt-400/60 hover:shadow-glow-volt group-hover:text-volt-300',
};

const glyphs = {
  FPS: '🎯',
  'Battle Royale': '🪂',
  MOBA: '⚔️',
  'Action RPG': '🗡️',
  'Hero Shooter': '💥',
  MMORPG: '🌍',
};

export default function Categories() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <p className="font-display text-sm uppercase tracking-[0.25em] text-acid-400">
          Find your vibe
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Browse by <span className="text-magenta-500 text-glow-magenta">genre</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {genreTiles.map((tile, i) => (
          <Reveal key={tile.name} delay={i * 60}>
            <Link
              to="/games"
              className={`group flex h-full flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-ink-800/50 p-5 transition-all duration-300 hover:-translate-y-1.5 ${accentMap[tile.accent]}`}
            >
              <span className="text-3xl">{glyphs[tile.name] ?? '🎮'}</span>
              <div>
                <div className="font-display text-base font-semibold leading-tight text-white transition-colors">
                  {tile.name}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/40">
                  {tile.count} {tile.count === 1 ? 'game' : 'games'}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
