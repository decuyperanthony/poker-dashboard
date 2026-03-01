import { type ReactNode, useCallback, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

import {
  CHIP,
  CHIP_ANIMATION,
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
// SparkleParticle — Golden burst particle (deterministic golden-angle position)
// ---------------------------------------------------------------------------

const GOLDEN_ANGLE = 137.508;

const SparkleParticle = ({ index }: { index: number }) => {
  const angle = (index * GOLDEN_ANGLE * Math.PI) / 180;
  const size =
    SPARKLE.sizeMin +
    ((index * 7 + 3) % (SPARKLE.sizeMax - SPARKLE.sizeMin + 1));
  const distance = SPARKLE.spread * (0.5 + ((index * 13 + 5) % 10) / 20);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: SPARKLE.color,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        willChange: 'transform, opacity',
      }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
      animate={{
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        opacity: 0,
        scale: 1,
      }}
      transition={{
        x: { type: 'spring', ...SPARKLE.spring },
        y: { type: 'spring', ...SPARKLE.spring },
        opacity: { duration: 0.6, delay: 0.2 },
        scale: { duration: 0.15 },
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// SparkleGroup — Burst of N sparkle particles
// ---------------------------------------------------------------------------

const sparkleIndices = Array.from({ length: SPARKLE.count }, (_, i) => i);

const SparkleGroup = () => (
  <>
    {sparkleIndices.map((i) => (
      <SparkleParticle key={i} index={i} />
    ))}
  </>
);

// ---------------------------------------------------------------------------
// PokerChip — Single animated chip with spring fall + 3D tumble + sparkles
// ---------------------------------------------------------------------------

const PokerChip = ({ index }: { index: number }) => {
  const delay = index * CHIP_ANIMATION.staggerDelay;
  const offsetX = index * CHIP_ANIMATION.stackOffset.x;
  const offsetY = index * CHIP_ANIMATION.stackOffset.y;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        willChange: 'transform, opacity',
        marginLeft: -CHIP.size / 2 + offsetX,
        marginTop: -CHIP.size / 2 + offsetY,
      }}
      initial={{
        y: -80,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        opacity: 0,
      }}
      animate={{
        y: 0,
        rotateX: CHIP_ANIMATION.tumble.rotateX,
        rotateY: CHIP_ANIMATION.tumble.rotateY,
        scale: 1,
        opacity: 1,
      }}
      transition={{
        y: { type: 'spring', ...CHIP_ANIMATION.fall, delay },
        rotateX: { type: 'spring', ...CHIP_ANIMATION.fall, delay },
        rotateY: { type: 'spring', ...CHIP_ANIMATION.fall, delay },
        scale: { type: 'spring', stiffness: 400, damping: 25, delay },
        opacity: { duration: 0.15, delay },
      }}
    >
      <ChipFace />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.25 }}
      >
        <SparkleGroup />
      </motion.div>
    </motion.div>
  );
};

// ---------------------------------------------------------------------------
// ChipsAnimationOverlay — Orchestrates all chips + grouped exit
// ---------------------------------------------------------------------------

const chipIndices = Array.from({ length: CHIP_ANIMATION.count }, (_, i) => i);

const ChipsAnimationOverlay = ({ onComplete }: { onComplete: () => void }) => {
  // Trigger onComplete after totalDuration via a motion callback
  // Using a single exit animation on the group wrapper
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: PERSPECTIVE }}
      aria-hidden="true"
      initial={{ opacity: 1, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: CHIP_ANIMATION.fadeOut.duration, ease: 'easeIn' }}
      onAnimationComplete={(definition) => {
        // Only fire on exit animation (opacity goes to 0)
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
};

// ---------------------------------------------------------------------------
// useChipAnimation — Reusable hook for triggering the animation
// ---------------------------------------------------------------------------

type UseChipAnimationReturn = {
  triggerAnimation: () => void;
  AnimationOverlay: ReactNode;
};

const useChipAnimation = (): UseChipAnimationReturn => {
  const [isAnimating, setIsAnimating] = useState(false);

  const triggerAnimation = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Schedule exit after fadeOut delay — AnimatePresence handles the exit anim
    setTimeout(
      () => {
        setIsAnimating(false);
      },
      CHIP_ANIMATION.totalDuration - CHIP_ANIMATION.fadeOut.duration * 1000,
    );
  }, [isAnimating]);

  const AnimationOverlay = (
    <AnimatePresence>
      {isAnimating && (
        <ChipsAnimationOverlay
          key="chips"
          onComplete={() => setIsAnimating(false)}
        />
      )}
    </AnimatePresence>
  );

  return { triggerAnimation, AnimationOverlay };
};

export { useChipAnimation };
