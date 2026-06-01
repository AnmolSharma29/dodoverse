import Reveal from './Reveal.jsx';

const features = [
  {
    title: '100% Free',
    desc: 'Every title we list is genuinely free to download and play. No paywalls, no trials, no catch.',
    accent: 'acid',
    icon: (c) => (
      <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Verified Links',
    desc: 'Links point only to official storefronts and trusted sources, checked so you stay safe.',
    accent: 'magenta',
    icon: (c) => (
      <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Direct Downloads',
    desc: 'Skip the maze of fake buttons. We send you straight to the real download in one click.',
    accent: 'volt',
    icon: (c) => (
      <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Updated Weekly',
    desc: 'New free releases and fresh links are added all the time, so the library never gets stale.',
    accent: 'acid',
    icon: (c) => (
      <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 12a9 9 0 11-3-6.7M21 4v4h-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const accentMap = {
  acid: 'text-acid-400 border-acid-500/30 group-hover:shadow-glow-acid group-hover:border-acid-500/60',
  magenta: 'text-magenta-400 border-magenta-500/30 group-hover:shadow-glow-magenta group-hover:border-magenta-500/60',
  volt: 'text-volt-400 border-volt-400/30 group-hover:shadow-glow-volt group-hover:border-volt-400/60',
};

export default function Features() {
  return (
    <section className="relative border-y border-white/10 bg-ink-900/40">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="text-center">
          <p className="font-display text-sm uppercase tracking-[0.25em] text-volt-400">
            Why Dodoverse
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Built for players, <span className="text-gradient">not for ads</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-white/10 bg-ink-800/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-ink-800">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border bg-ink-950/60 transition-all duration-300 ${accentMap[f.accent]}`}
                >
                  {f.icon('h-6 w-6')}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
