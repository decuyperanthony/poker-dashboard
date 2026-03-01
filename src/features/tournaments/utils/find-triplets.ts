import type { Tournament } from '@/data';

import { FILTER } from '@/constants';

export type Triplet = {
  tournaments: [Tournament, Tournament, Tournament];
  totalBuyIn: number;
};

type FindTripletsOptions = {
  limit?: number;
};

/**
 * Finds all valid tournament triplets within a budget range.
 *
 * A valid triplet satisfies:
 * - sum(buyIn) is between `min` and `max` (inclusive)
 * - no two tournaments start within 1 hour of each other
 *
 * Uses precomputed time-compatibility matrix + sorted buyIn for pruning.
 *
 * @param tournaments - Full tournament list (sliced to first 350 internally)
 * @param min - Minimum total buy-in (inclusive)
 * @param max - Maximum total buy-in (inclusive)
 * @param options - Optional limit on results (default 200)
 */
export const findTriplets = (
  tournaments: readonly Tournament[],
  min: number,
  max: number,
  options: FindTripletsOptions = {},
): Triplet[] => {
  const { limit = FILTER.maxResults } = options;
  const pool = tournaments.slice(0, FILTER.maxTournaments);
  const n = pool.length;

  if (n < FILTER.tripletSize) return [];

  // Precompute timestamps once
  const timestamps = pool.map((t) => new Date(t.startDate).getTime());

  // Precompute time-compatibility matrix (flat array for cache locality)
  const timeCompatible = new Uint8Array(n * n);
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      const compatible =
        Math.abs(timestamps[a] - timestamps[b]) >= FILTER.minTimeBetweenMs
          ? 1
          : 0;
      timeCompatible[a * n + b] = compatible;
      timeCompatible[b * n + a] = compatible;
    }
  }

  // Sort indices by buyIn ascending (stable, preserves original refs)
  const indices = Array.from({ length: n }, (_, i) => i);
  indices.sort((a, b) => pool[a].buyIn - pool[b].buyIn);

  const buyIns = indices.map((idx) => pool[idx].buyIn);

  const results: Triplet[] = [];

  for (let i = 0; i < n - 2; i++) {
    // Pruning: smallest possible sum with i is buyIns[i] + buyIns[i+1] + buyIns[i+2]
    if (buyIns[i] + buyIns[i + 1] + buyIns[i + 2] > max) break;

    const idxI = indices[i];

    for (let j = i + 1; j < n - 1; j++) {
      const sumIJ = buyIns[i] + buyIns[j];

      // Pruning: smallest possible sum with i,j is sumIJ + buyIns[j+1]
      if (sumIJ + buyIns[j + 1] > max) break;

      const idxJ = indices[j];

      // Time check i-j (not monotone, must continue)
      if (!timeCompatible[idxI * n + idxJ]) continue;

      for (let k = j + 1; k < n; k++) {
        const total = sumIJ + buyIns[k];

        // Pruning: sorted, so all subsequent k will be >= max
        if (total > max) break;

        // Budget min check
        if (total < min) continue;

        const idxK = indices[k];

        // Time checks for (i,k) and (j,k)
        if (!timeCompatible[idxI * n + idxK]) continue;
        if (!timeCompatible[idxJ * n + idxK]) continue;

        results.push({
          tournaments: [pool[idxI], pool[idxJ], pool[idxK]],
          totalBuyIn: total,
        });

        if (results.length >= limit) {
          results.sort((a, b) => a.totalBuyIn - b.totalBuyIn);
          return results;
        }
      }
    }
  }

  results.sort((a, b) => a.totalBuyIn - b.totalBuyIn);
  return results;
};
