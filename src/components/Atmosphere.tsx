const BUBBLES = [
  { left: "4%", size: 8, delay: 0, duration: 15, opacity: 0.45 },
  { left: "12%", size: 4, delay: 4, duration: 12, opacity: 0.35 },
  { left: "21%", size: 11, delay: 8, duration: 19, opacity: 0.25 },
  { left: "33%", size: 5, delay: 2, duration: 14, opacity: 0.4 },
  { left: "44%", size: 7, delay: 10, duration: 17, opacity: 0.3 },
  { left: "57%", size: 3, delay: 6, duration: 13, opacity: 0.45 },
  { left: "66%", size: 9, delay: 1, duration: 18, opacity: 0.22 },
  { left: "74%", size: 5, delay: 12, duration: 16, opacity: 0.35 },
  { left: "83%", size: 12, delay: 5, duration: 20, opacity: 0.2 },
  { left: "91%", size: 4, delay: 9, duration: 14, opacity: 0.4 },
  { left: "97%", size: 7, delay: 3, duration: 17, opacity: 0.28 },
];

const STEAM = [
  { left: "8%", top: "58%", size: 220, delay: 0, duration: 18 },
  { left: "68%", top: "44%", size: 300, delay: 5, duration: 23 },
  { left: "38%", top: "82%", size: 180, delay: 10, duration: 20 },
];

export function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(224,163,68,0.055),transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,220,170,0.022)_1px,transparent_1px),linear-gradient(rgba(255,220,170,0.018)_1px,transparent_1px)] bg-[size:120px_120px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
      <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] animate-soft-glow rounded-full bg-ember/10 blur-[110px]" />
      <div className="absolute -right-32 bottom-0 h-[380px] w-[380px] animate-soft-glow rounded-full bg-amber/[0.07] blur-[110px] [animation-delay:2s]" />

      {STEAM.map((s, index) => (
        <span
          key={`steam-${index}`}
          className="animate-steam absolute rounded-full bg-gradient-to-t from-transparent via-beige/10 to-transparent blur-2xl"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size * 1.6,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {BUBBLES.map((b, index) => (
        <span
          key={`bubble-${index}`}
          className="animate-float-up absolute bottom-0 rounded-full border border-gold/50 bg-gradient-to-t from-amber/20 to-transparent"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
    </div>
  );
}
