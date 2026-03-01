import { describe, expect, it } from 'vitest';

import type { Tournament } from '@/data';

import { buildTournamentSections } from './group-tournaments';

const makeTournament = (
  overrides: Partial<Tournament> & { tournamentId: number },
): Tournament => ({
  name: 'Test',
  limit: 'NLHE',
  startDate: '2023-09-18T00:00:00.000Z',
  buyIn: 10,
  prizepool: 100,
  nbPlayers: 50,
  flag: 'FR',
  icons: [],
  ...overrides,
});

describe('buildTournamentSections', () => {
  it('returns empty array for no tournaments', () => {
    expect(buildTournamentSections([])).toEqual([]);
  });

  it('marks no tournament as first highlighted when none are highlighted', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1 }),
      makeTournament({ tournamentId: 2 }),
    ];
    const result = buildTournamentSections(tournaments);
    expect(result).toHaveLength(2);
    expect(result.every((s) => !s.isFirstHighlighted)).toBe(true);
  });

  it('marks only the first tournament in a highlighted group', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1 }),
      makeTournament({ tournamentId: 2, highlighted: true }),
      makeTournament({ tournamentId: 3, highlighted: true }),
      makeTournament({ tournamentId: 4 }),
    ];
    const result = buildTournamentSections(tournaments);
    expect(result).toHaveLength(4);
    expect(result[0].isFirstHighlighted).toBe(false);
    expect(result[1].isFirstHighlighted).toBe(true);
    expect(result[2].isFirstHighlighted).toBe(false);
    expect(result[3].isFirstHighlighted).toBe(false);
  });

  it('marks first tournament in each separate highlighted group', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1, highlighted: true }),
      makeTournament({ tournamentId: 2 }),
      makeTournament({ tournamentId: 3, highlighted: true }),
    ];
    const result = buildTournamentSections(tournaments);
    const firstHighlighted = result.filter((s) => s.isFirstHighlighted);
    expect(firstHighlighted).toHaveLength(2);
  });
});
