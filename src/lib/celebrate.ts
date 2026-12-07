import confetti from "canvas-confetti";

const GOLD_TONES = ["#f4e9d8", "#e0a344", "#d8b877", "#bd6a33", "#fff3d6"];

const BASE = {
  colors: GOLD_TONES,
  zIndex: 80,
  disableForReducedMotion: true,
  ticks: 110,
  gravity: 1.05,
  decay: 0.93,
} as const;

/** Праздничный салют при входе: пара коротких залпов и всё. */
export function launchFireworks(duration = 1600) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  confetti({
    ...BASE,
    particleCount: 90,
    spread: 95,
    origin: { y: 0.6 },
    startVelocity: 38,
    scalar: 1.05,
  });

  const end = Date.now() + duration;
  let lastShot = 0;

  const frame = (now: number) => {
    if (now - lastShot > 260) {
      lastShot = now;
      confetti({
        ...BASE,
        particleCount: 16,
        angle: 58,
        spread: 55,
        origin: { x: 0.02, y: 0.78 },
        startVelocity: 42,
        scalar: 0.95,
      });
      confetti({
        ...BASE,
        particleCount: 16,
        angle: 122,
        spread: 55,
        origin: { x: 0.98, y: 0.78 },
        startVelocity: 42,
        scalar: 0.95,
      });
    }

    if (Date.now() < end) requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}

/** Небольшой золотой залп в конкретной точке (для купонов). */
export function burstAt(x: number, y: number) {
  confetti({
    ...BASE,
    particleCount: 40,
    spread: 65,
    origin: { x, y },
    startVelocity: 28,
    scalar: 0.85,
  });
}

/** Короткий «дождь» из золотистого конфетти. */
export function softCelebration() {
  confetti({
    ...BASE,
    particleCount: 35,
    spread: 80,
    origin: { y: 0.3 },
    startVelocity: 22,
    gravity: 0.9,
    scalar: 0.8,
  });
}
