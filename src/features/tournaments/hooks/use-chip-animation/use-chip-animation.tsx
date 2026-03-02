import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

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
  // Track whether AnimatePresence should be mounted (lazy — avoids 2600+ idle instances)
  const [showOverlay, setShowOverlay] = useState(false);
  const animatingRef = useRef(false);

  const triggerAnimation = useCallback(() => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    setShowOverlay(true);
    setIsAnimating(true);
  }, []);

  // Start exit timer AFTER React commits the render (not in the event handler)
  // so the animation gets its full visible duration
  useEffect(() => {
    if (!isAnimating) return;
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, CHIP_ANIMATION.totalDurationMs - CHIP_ANIMATION.fadeOut.durationMs);
    return () => clearTimeout(timer);
  }, [isAnimating]);

  const handleComplete = useCallback(() => {
    setIsAnimating(false);
    setShowOverlay(false);
    animatingRef.current = false;
  }, []);

  const AnimationOverlay = showOverlay ? (
    <AnimatePresence>
      {isAnimating && (
        <ChipsAnimationOverlay key="chips" onComplete={handleComplete} />
      )}
    </AnimatePresence>
  ) : null;

  return { triggerAnimation, AnimationOverlay };
};

export { useChipAnimation };
