import { useCallback, useMemo, useState } from 'react';

import { FILTER } from '@/constants';
import { tournaments } from '@/data';

import { type Triplet, findTriplets } from '../utils/find-triplets';

type TripletFilterState = {
  range: [number, number];
  results: Triplet[] | null;
  isOpen: boolean;
};

export const useTripletFilter = () => {
  const maxTotalBuyIn = useMemo(
    () =>
      FILTER.tripletSize *
      Math.max(
        ...tournaments.slice(0, FILTER.maxTournaments).map((t) => t.buyIn),
      ),
    [],
  );

  const [state, setState] = useState<TripletFilterState>({
    range: [0, maxTotalBuyIn],
    results: null,
    isOpen: false,
  });

  const setRange = useCallback((value: readonly number[]) => {
    setState((prev) => ({
      ...prev,
      range: [value[0], value[1]],
    }));
  }, []);

  const search = useCallback(() => {
    const [min, max] = state.range;
    const results = findTriplets(tournaments, min, max);
    setState((prev) => ({ ...prev, results }));
  }, [state.range]);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      range: [0, maxTotalBuyIn],
      results: null,
    }));
  }, [maxTotalBuyIn]);

  const open = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: true }));
  }, []);

  const close = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return {
    range: state.range,
    maxTotalBuyIn,
    results: state.results,
    isOpen: state.isOpen,
    setRange,
    search,
    reset,
    open,
    close,
  };
};
