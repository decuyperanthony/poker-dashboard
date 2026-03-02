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
} as const;

export const PERSPECTIVE = 800;

/** CSS animation timing — used instead of Framer Motion for enter animations
 * to guarantee compositor-thread execution on mobile. */
export const CSS_TIMING = {
  chipEnter: {
    durationMs: 550,
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  sparkleBurst: {
    durationMs: 700,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  sparkleFadeIn: {
    durationMs: 150,
    easing: 'ease-out',
    delayOffsetMs: 250,
  },
} as const;
