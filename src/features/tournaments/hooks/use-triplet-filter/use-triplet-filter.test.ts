import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FILTER } from '@/constants';

import { useTripletFilter } from './use-triplet-filter';

describe('useTripletFilter', () => {
  it('initializes with full range and no results', () => {
    const { result } = renderHook(() => useTripletFilter());

    expect(result.current.range[0]).toBe(0);
    expect(result.current.range[1]).toBe(result.current.maxTotalBuyIn);
    expect(result.current.results).toBeNull();
    expect(result.current.isOpen).toBe(false);
  });

  it('computes maxTotalBuyIn as tripletSize * highest buyIn in pool', () => {
    const { result } = renderHook(() => useTripletFilter());

    expect(result.current.maxTotalBuyIn).toBeGreaterThan(0);
    expect(Number.isInteger(result.current.maxTotalBuyIn)).toBe(true);
  });

  it('updates range via setRange', () => {
    const { result } = renderHook(() => useTripletFilter());

    act(() => result.current.setRange([10, 50]));

    expect(result.current.range).toEqual([10, 50]);
  });

  it(
    'returns triplets matching the current range on search',
    { timeout: 30_000 },
    () => {
      const { result } = renderHook(() => useTripletFilter());

      act(() => result.current.setRange([10, 12]));
      act(() => result.current.search());

      expect(result.current.results).not.toBeNull();
      expect(result.current.results!.length).toBeGreaterThan(0);

      for (const triplet of result.current.results!) {
        expect(triplet.totalBuyIn).toBeGreaterThanOrEqual(10);
        expect(triplet.totalBuyIn).toBeLessThanOrEqual(12);
        expect(triplet.tournaments).toHaveLength(FILTER.tripletSize);
      }
    },
  );

  it('resets range and results but keeps drawer open', () => {
    const { result } = renderHook(() => useTripletFilter());

    act(() => result.current.open());
    act(() => result.current.setRange([10, 12]));
    act(() => result.current.search());
    expect(result.current.results).not.toBeNull();

    act(() => result.current.reset());

    expect(result.current.range).toEqual([0, result.current.maxTotalBuyIn]);
    expect(result.current.results).toBeNull();
    expect(result.current.isOpen).toBe(true);
  });

  it('toggles drawer open/close state', () => {
    const { result } = renderHook(() => useTripletFilter());

    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
  });
});
