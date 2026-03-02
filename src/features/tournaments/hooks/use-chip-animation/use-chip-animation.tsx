import { type ReactNode, useCallback, useRef, useState } from 'react';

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
  const guardRef = useRef(false);

  const triggerAnimation = useCallback(() => {
    if (guardRef.current) return;
    guardRef.current = true;
    setIsAnimating(true);

    setTimeout(() => {
      setIsAnimating(false);
    }, CHIP_ANIMATION.totalDurationMs - CHIP_ANIMATION.fadeOut.durationMs);
  }, []);

  const AnimationOverlay = (
    <AnimatePresence>
      {isAnimating && (
        <ChipsAnimationOverlay
          key="chips"
          onComplete={() => {
            guardRef.current = false;
            setIsAnimating(false);
          }}
        />
      )}
    </AnimatePresence>
  );

  return { triggerAnimation, AnimationOverlay };
};

export { useChipAnimation };
