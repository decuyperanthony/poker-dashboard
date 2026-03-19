import { type ReactNode, useEffect, useState } from 'react';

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

  useEffect(() => {
    if (!isAnimating) return;

    const timeoutId = setTimeout(() => {
      setIsAnimating(false);
    }, CHIP_ANIMATION.totalDurationMs - CHIP_ANIMATION.fadeOut.durationMs);

    return () => clearTimeout(timeoutId);
  }, [isAnimating]);

  const triggerAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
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
