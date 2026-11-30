import confetti from "canvas-confetti";

const PINK_PALETTE = [
  "#FF85B3",
  "#FFB3D1",
  "#FFD6E8",
  "#E75480",
  "#F6D399",
  "#FFF0F6",
];

export function fireSweet17Confetti(): void {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 85,
    spread: 75,
    origin: { y: 0.62 },
    colors: PINK_PALETTE,
    scalar: 1.05,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.68 },
      colors: PINK_PALETTE,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.68 },
      colors: PINK_PALETTE,
    });
  }, 220);
}

export function fireGentleSparkles(): void {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 28,
    spread: 50,
    startVelocity: 24,
    origin: { y: 0.55 },
    colors: PINK_PALETTE,
    scalar: 0.85,
  });
}
