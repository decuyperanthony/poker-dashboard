import { describe, expect, it } from 'vitest';

import type { Tournament } from '@/data';

import { groupTournaments } from './group-tournaments';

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

describe('groupTournaments', () => {
  it('returns empty array for no tournaments', () => {
    expect(groupTournaments([])).toEqual([]);
  });

  it('returns rows without banners when no highlighted', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1 }),
      makeTournament({ tournamentId: 2 }),
    ];
    const result = groupTournaments(tournaments);
    expect(result).toHaveLength(2);
    expect(result.every((s) => s.type === 'row')).toBe(true);
  });

  it('inserts banner before first highlighted in a group', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1 }),
      makeTournament({ tournamentId: 2, highlighted: true }),
      makeTournament({ tournamentId: 3, highlighted: true }),
      makeTournament({ tournamentId: 4 }),
    ];
    const result = groupTournaments(tournaments);
    expect(result).toHaveLength(5); // 4 rows + 1 banner
    expect(result[0].type).toBe('row');
    expect(result[1].type).toBe('banner');
    expect(result[2].type).toBe('row');
    expect(result[3].type).toBe('row');
    expect(result[4].type).toBe('row');
  });

  it('inserts multiple banners for separate highlighted groups', () => {
    const tournaments = [
      makeTournament({ tournamentId: 1, highlighted: true }),
      makeTournament({ tournamentId: 2 }),
      makeTournament({ tournamentId: 3, highlighted: true }),
    ];
    const result = groupTournaments(tournaments);
    const banners = result.filter((s) => s.type === 'banner');
    expect(banners).toHaveLength(2);
  });
});
