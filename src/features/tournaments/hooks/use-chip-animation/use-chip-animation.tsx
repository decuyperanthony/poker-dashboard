import { type ReactNode, useState } from 'react';

import { AnimatePresence } from 'framer-motion';

import {
  CHIP_ANIMATION,
  ChipsAnimationOverlay,
} from '../../components/ChipsAnimation';

type UseChipAnimationReturn = {
  triggerAnimation: () => void;
  AnimationOverlay: ReactNode;
};

const useChipAnimation = (): UseChipAnimationReturn => {
  const [isAnimating, setIsAnimating] = useState(false);

  const triggerAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Schedule exit after show phase — AnimatePresence handles the exit anim
    setTimeout(() => {
      setIsAnimating(false);
    }, CHIP_ANIMATION.totalDurationMs - CHIP_ANIMATION.fadeOut.durationMs);
  };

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
