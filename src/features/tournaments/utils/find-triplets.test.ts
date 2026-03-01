import { describe, expect, it } from 'vitest';

import type { Tournament } from '@/data';
import { tournaments } from '@/data';

import { findTriplets } from './find-triplets';

const createTournament = (overrides?: Partial<Tournament>): Tournament => ({
  tournamentId: 1,
  name: 'Test Tournament',
  limit: 'NLHE',
  startDate: '2023-09-18T14:00:00.000Z',
  buyIn: 10,
  prizepool: 1000,
  nbPlayers: 100,
  flag: 'FR',
  icons: [],
  ...overrides,
});

/** Creates n tournaments spaced `hoursApart` hours from each other */
const createSpacedTournaments = (
  n: number,
  hoursApart: number,
  buyIn = 10,
): Tournament[] =>
  Array.from({ length: n }, (_, i) =>
    createTournament({
      tournamentId: i + 1,
      startDate: new Date(
        Date.UTC(2023, 8, 18, 14 + i * hoursApart, 0, 0),
      ).toISOString(),
      buyIn,
    }),
  );

describe('findTriplets', () => {
  describe('time boundary checks', () => {
    it('accepts triplet where all tournaments are exactly 60 min apart', () => {
      const pool = createSpacedTournaments(3, 1);

      const results = findTriplets(pool, 0, 100);

      expect(results).toHaveLength(1);
      expect(results[0].totalBuyIn).toBe(30);
    });

    it('rejects triplet where two tournaments are 59 min apart', () => {
      const pool = [
        createTournament({
          tournamentId: 1,
          startDate: '2023-09-18T14:00:00.000Z',
          buyIn: 10,
        }),
        createTournament({
          tournamentId: 2,
          startDate: '2023-09-18T14:59:00.000Z',
          buyIn: 10,
        }),
        createTournament({
          tournamentId: 3,
          startDate: '2023-09-18T16:00:00.000Z',
          buyIn: 10,
        }),
      ];

      const results = findTriplets(pool, 0, 100);

      expect(results).toHaveLength(0);
    });

    it('handles mixed time-compatible and time-incompatible pairs', () => {
      const pool = [
        createTournament({
          tournamentId: 1,
          startDate: '2023-09-18T10:00:00.000Z',
          buyIn: 5,
        }),
        createTournament({
          tournamentId: 2,
          startDate: '2023-09-18T10:30:00.000Z',
          buyIn: 5,
        }),
        createTournament({
          tournamentId: 3,
          startDate: '2023-09-18T12:00:00.000Z',
          buyIn: 5,
        }),
        createTournament({
          tournamentId: 4,
          startDate: '2023-09-18T14:00:00.000Z',
          buyIn: 5,
        }),
      ];

      // Valid triplets: (1,3,4), (2,3,4) — pair (1,2) is too close
      const results = findTriplets(pool, 0, 100);

      expect(results).toHaveLength(2);
    });
  });

  describe('budget boundaries', () => {
    it('includes triplet with totalBuyIn exactly equal to min', () => {
      const pool = createSpacedTournaments(3, 2, 10);

      const results = findTriplets(pool, 30, 100);

      expect(results).toHaveLength(1);
      expect(results[0].totalBuyIn).toBe(30);
    });

    it('includes triplet with totalBuyIn exactly equal to max', () => {
      const pool = createSpacedTournaments(3, 2, 10);

      const results = findTriplets(pool, 0, 30);

      expect(results).toHaveLength(1);
      expect(results[0].totalBuyIn).toBe(30);
    });

    it('excludes triplet below min', () => {
      const pool = createSpacedTournaments(3, 2, 10);

      const results = findTriplets(pool, 31, 100);

      expect(results).toHaveLength(0);
    });

    it('excludes triplet above max', () => {
      const pool = createSpacedTournaments(3, 2, 10);

      const results = findTriplets(pool, 0, 29);

      expect(results).toHaveLength(0);
    });
  });

  describe('sort order', () => {
    it('returns results sorted by totalBuyIn ascending', () => {
      const pool = [
        createTournament({
          tournamentId: 1,
          startDate: '2023-09-18T10:00:00.000Z',
          buyIn: 10,
        }),
        createTournament({
          tournamentId: 2,
          startDate: '2023-09-18T12:00:00.000Z',
          buyIn: 20,
        }),
        createTournament({
          tournamentId: 3,
          startDate: '2023-09-18T14:00:00.000Z',
          buyIn: 5,
        }),
        createTournament({
          tournamentId: 4,
          startDate: '2023-09-18T16:00:00.000Z',
          buyIn: 15,
        }),
      ];

      const results = findTriplets(pool, 0, 100);

      for (let i = 1; i < results.length; i++) {
        expect(results[i].totalBuyIn).toBeGreaterThanOrEqual(
          results[i - 1].totalBuyIn,
        );
      }
    });
  });

  describe('limit', () => {
    it('respects max results limit', () => {
      const pool = createSpacedTournaments(10, 2, 5);

      const results = findTriplets(pool, 0, 100, { limit: 3 });

      expect(results).toHaveLength(3);
    });
  });

  describe('edge cases', () => {
    it('returns empty array for empty input', () => {
      expect(findTriplets([], 0, 100)).toEqual([]);
    });

    it('returns empty array for fewer than 3 tournaments', () => {
      const pool = createSpacedTournaments(2, 2);

      expect(findTriplets(pool, 0, 100)).toEqual([]);
    });

    it('returns empty array when all tournaments start at the same time', () => {
      const pool = Array.from({ length: 5 }, (_, i) =>
        createTournament({
          tournamentId: i + 1,
          startDate: '2023-09-18T14:00:00.000Z',
          buyIn: 10,
        }),
      );

      expect(findTriplets(pool, 0, 100)).toEqual([]);
    });

    it('handles tournaments with buyIn = 0', () => {
      const pool = createSpacedTournaments(3, 2, 0);

      const results = findTriplets(pool, 0, 100);

      expect(results).toHaveLength(1);
      expect(results[0].totalBuyIn).toBe(0);
    });
  });

  describe('real data', () => {
    it('finds triplets in actual tournament data', () => {
      const results = findTriplets(tournaments, 10, 50);

      expect(results.length).toBeGreaterThan(0);

      for (const triplet of results) {
        expect(triplet.totalBuyIn).toBeGreaterThanOrEqual(10);
        expect(triplet.totalBuyIn).toBeLessThanOrEqual(50);
        expect(triplet.tournaments).toHaveLength(3);
      }
    });

    it('returns sorted results with real data', () => {
      const results = findTriplets(tournaments, 5, 30);

      for (let i = 1; i < results.length; i++) {
        expect(results[i].totalBuyIn).toBeGreaterThanOrEqual(
          results[i - 1].totalBuyIn,
        );
      }
    });

    it('ensures time constraints hold on real data results', () => {
      const results = findTriplets(tournaments, 10, 100);
      const ONE_HOUR_MS = 60 * 60 * 1000;

      for (const triplet of results) {
        const times = triplet.tournaments.map(
          (t) => new Date(t.startDate).getTime(),
        );

        // Check all 3 pairs
        expect(Math.abs(times[0] - times[1])).toBeGreaterThanOrEqual(
          ONE_HOUR_MS,
        );
        expect(Math.abs(times[0] - times[2])).toBeGreaterThanOrEqual(
          ONE_HOUR_MS,
        );
        expect(Math.abs(times[1] - times[2])).toBeGreaterThanOrEqual(
          ONE_HOUR_MS,
        );
      }
    });
  });
});
