/**
 * Tweakable constants for the poker chip registration animation.
 * Separated from component code so designers/devs can tune without touching JSX.
 */

export const CHIP = {
  size: 38,
  stripeCount: 8,
  colors: {
    face: '#C41E3A',
    stripe: 'white',
    rim: '#8B1A1A',
    highlight: 'rgba(255,255,255,0.25)',
  },
} as const;

export const CHIP_ANIMATION = {
  count: 3,
  staggerDelay: 0.06,
  fall: { stiffness: 260, damping: 18, mass: 0.8 },
  tumble: { rotateX: 25, rotateY: 15 },
  stackOffset: { x: 5, y: -3 },
  fadeOut: { delayMs: 1200, durationMs: 400, exitScale: 0.85 },
  totalDurationMs: 1800,
} as const;

export const SPARKLE = {
  count: 8,
  sizeMin: 3,
  sizeMax: 6,
  color: '#FFD700',
  spread: 35,
  spring: { stiffness: 200, damping: 15, mass: 0.5 },
} as const;

export const PERSPECTIVE = 800;
