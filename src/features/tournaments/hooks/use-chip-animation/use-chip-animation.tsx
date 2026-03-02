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

const DISMISS_DELAY =
  CHIP_ANIMATION.totalDurationMs - CHIP_ANIMATION.fadeOut.durationMs;

const useChipAnimation = (): UseChipAnimationReturn => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const guardRef = useRef(false);

  const onComplete = useCallback(() => {
    guardRef.current = false;
    setIsAnimating(false);
    setShowOverlay(false);
  }, []);

  const triggerAnimation = useCallback(() => {
    if (guardRef.current) return;
    guardRef.current = true;
    setShowOverlay(true);
    setIsAnimating(true);
  }, []);

  // Start dismissal timer AFTER paint — not at click time.
  // On mobile, React render can block the main thread for ~1s.
  // A setTimeout in the click handler would race with that render,
  // leaving the chips only milliseconds to display before exit starts.
  useEffect(() => {
    if (!isAnimating) return;
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, DISMISS_DELAY);
    return () => clearTimeout(timer);
  }, [isAnimating]);

  // Safety: force-reset if onAnimationComplete never fires (mobile edge case)
  useEffect(() => {
    if (!showOverlay) return;
    const safety = setTimeout(() => {
      guardRef.current = false;
      setShowOverlay(false);
      setIsAnimating(false);
    }, CHIP_ANIMATION.totalDurationMs + 1000);
    return () => clearTimeout(safety);
  }, [showOverlay]);

  const AnimationOverlay = showOverlay ? (
    <AnimatePresence>
      {isAnimating && (
        <ChipsAnimationOverlay key="chips" onComplete={onComplete} />
      )}
    </AnimatePresence>
  ) : null;

  return { triggerAnimation, AnimationOverlay };
};

export { useChipAnimation };
