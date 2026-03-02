import { motion } from 'framer-motion';

import './chip-animation.css';

import {
  CHIP,
  CHIP_ANIMATION,
  CSS_TIMING,
  PERSPECTIVE,
  SPARKLE,
} from './chip-animation.constants';

// ---------------------------------------------------------------------------
// ChipFace — Pure CSS poker chip (conic-gradient stripes on outer ring)
// ---------------------------------------------------------------------------

const chipGradient = (() => {
  const stops: Array<string> = [];
  const sliceAngle = 360 / (CHIP.stripeCount * 2);

  for (let i = 0; i < CHIP.stripeCount * 2; i++) {
    const color = i % 2 === 0 ? CHIP.colors.face : CHIP.colors.stripe;
    stops.push(`${color} ${i * sliceAngle}deg ${(i + 1) * sliceAngle}deg`);
  }

  return `conic-gradient(from 0deg, ${stops.join(', ')})`;
})();

// Inner circle covers 62% — stripes only visible on outer ring like real chips
const innerRatio = 0.62;
const innerSize = CHIP.size * innerRatio;
const innerOffset = (CHIP.size - innerSize) / 2;

const ChipFace = () => (
  <div
    className="relative rounded-full"
    style={{
      width: CHIP.size,
      height: CHIP.size,
      background: chipGradient,
      boxShadow: `inset 0 0 0 2px ${CHIP.colors.rim}, 0 2px 6px rgba(0,0,0,0.35)`,
    }}
  >
    {/* White ring between stripes and inner face */}
    <div
      className="absolute rounded-full"
      style={{
        top: innerOffset - 2,
        left: innerOffset - 2,
        width: innerSize + 4,
        height: innerSize + 4,
        background: 'white',
      }}
    />
    {/* Inner solid face */}
    <div
      className="absolute rounded-full"
      style={{
        top: innerOffset,
        left: innerOffset,
        width: innerSize,
        height: innerSize,
        background: `radial-gradient(circle at 40% 35%, ${CHIP.colors.highlight}, ${CHIP.colors.face} 60%, ${CHIP.colors.rim})`,
      }}
    />
  </div>
);

// ---------------------------------------------------------------------------
// SparkleParticle — Golden burst particle (CSS @keyframes, not Framer Motion)
// ---------------------------------------------------------------------------

const GOLDEN_ANGLE = 137.508;

const SparkleParticle = ({
  index,
  delayMs,
}: {
  index: number;
  delayMs: number;
}) => {
  const angle = (index * GOLDEN_ANGLE * Math.PI) / 180;
  const size =
    SPARKLE.sizeMin +
    ((index * 7 + 3) % (SPARKLE.sizeMax - SPARKLE.sizeMin + 1));
  const distance = SPARKLE.spread * (0.5 + ((index * 13 + 5) % 10) / 20);

  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: SPARKLE.color,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        '--sparkle-tx': `${Math.cos(angle) * distance}px`,
        '--sparkle-ty': `${Math.sin(angle) * distance}px`,
        animation: `sparkle-burst ${CSS_TIMING.sparkleBurst.durationMs}ms ${CSS_TIMING.sparkleBurst.easing} ${delayMs}ms both`,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// SparkleGroup — Burst of N sparkle particles
// ---------------------------------------------------------------------------

const sparkleIndices = Array.from({ length: SPARKLE.count }, (_, i) => i);

const SparkleGroup = ({ delayMs }: { delayMs: number }) => (
  <div
    style={{
      animation: `sparkle-fade-in ${CSS_TIMING.sparkleFadeIn.durationMs}ms ${CSS_TIMING.sparkleFadeIn.easing} ${delayMs}ms both`,
    }}
  >
    {sparkleIndices.map((i) => (
      <SparkleParticle key={i} index={i} delayMs={delayMs} />
    ))}
  </div>
);

// ---------------------------------------------------------------------------
// PokerChip — CSS @keyframes enter (compositor thread) + sparkles
// ---------------------------------------------------------------------------

const PokerChip = ({ index }: { index: number }) => {
  const delayMs = index * CHIP_ANIMATION.staggerDelay * 1000;
  const offsetX = index * CHIP_ANIMATION.stackOffset.x;
  const offsetY = index * CHIP_ANIMATION.stackOffset.y;
  const sparkleDelayMs = delayMs + CSS_TIMING.sparkleFadeIn.delayOffsetMs;

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        marginLeft: -CHIP.size / 2 + offsetX,
        marginTop: -CHIP.size / 2 + offsetY,
        animation: `chip-enter ${CSS_TIMING.chipEnter.durationMs}ms ${CSS_TIMING.chipEnter.easing} ${delayMs}ms both`,
      }}
    >
      <ChipFace />
      <SparkleGroup delayMs={sparkleDelayMs} />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ChipsAnimationOverlay — CSS enter for children, Framer Motion exit for group
// ---------------------------------------------------------------------------

const chipIndices = Array.from({ length: CHIP_ANIMATION.count }, (_, i) => i);

export const ChipsAnimationOverlay = ({
  onComplete,
}: {
  onComplete: () => void;
}) => (
  <motion.div
    className="pointer-events-none absolute inset-0"
    style={{ perspective: PERSPECTIVE }}
    aria-hidden="true"
    initial={{ opacity: 1, scale: 1 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: CHIP_ANIMATION.fadeOut.exitScale }}
    transition={{
      duration: CHIP_ANIMATION.fadeOut.durationMs / 1000,
      ease: 'easeIn',
    }}
    onAnimationComplete={(definition) => {
      if (
        typeof definition === 'object' &&
        definition !== null &&
        'opacity' in definition &&
        definition.opacity === 0
      ) {
        onComplete();
      }
    }}
  >
    <div className="relative size-full" style={{ perspective: PERSPECTIVE }}>
      {chipIndices.map((i) => (
        <PokerChip key={i} index={i} />
      ))}
    </div>
  </motion.div>
);
