const items = [
  'FREE FOREVER',
  'NO SIGN-UP',
  'DIRECT LINKS',
  'FPS',
  'BATTLE ROYALE',
  'MOBA',
  'ACTION RPG',
  'HERO SHOOTER',
  'MMORPG',
  'VERIFIED SOURCES',
  'UPDATED WEEKLY',
];

export default function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="relative border-y border-white/10 bg-ink-900/60 py-4">
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {row.map((label, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
                {label}
              </span>
              <span className="text-acid-500">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
