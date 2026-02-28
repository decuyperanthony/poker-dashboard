import { describe, expect, it } from 'vitest';

import {
  formatCurrency,
  formatPlayers,
  formatTournamentDate,
} from './formatters';

const refDate = new Date('2023-09-18T00:00:00.000Z');

describe('formatTournamentDate', () => {
  it('returns "Auj." for same day', () => {
    expect(formatTournamentDate('2023-09-18T14:30:00.000Z', refDate)).toBe(
      'Auj. 14:30',
    );
  });

  it('returns "Auj." for midnight', () => {
    expect(formatTournamentDate('2023-09-18T00:00:00.000Z', refDate)).toBe(
      'Auj. 00:00',
    );
  });

  it('returns "Dem." for next day', () => {
    expect(formatTournamentDate('2023-09-19T20:00:00.000Z', refDate)).toBe(
      'Dem. 20:00',
    );
  });

  it('returns weekday abbreviation for 2-6 days ahead', () => {
    // 2023-09-20 is a Wednesday (index 3)
    expect(formatTournamentDate('2023-09-20T18:00:00.000Z', refDate)).toBe(
      'Mer. 18:00',
    );
    // 2023-09-23 is a Saturday (index 6)
    expect(formatTournamentDate('2023-09-23T12:00:00.000Z', refDate)).toBe(
      'Sam. 12:00',
    );
  });

  it('returns dd/MM/yyyy for 7+ days ahead', () => {
    expect(formatTournamentDate('2023-09-25T10:00:00.000Z', refDate)).toBe(
      '25/09/2023',
    );
    expect(formatTournamentDate('2023-10-01T08:00:00.000Z', refDate)).toBe(
      '01/10/2023',
    );
  });
});

describe('formatCurrency', () => {
  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('0 €');
  });

  it('formats small values', () => {
    expect(formatCurrency(20)).toBe('20 €');
  });

  it('formats thousands with space separator', () => {
    expect(formatCurrency(15000)).toMatch(/15.000 €/);
  });

  it('formats large values', () => {
    expect(formatCurrency(100000)).toMatch(/100.000 €/);
  });
});

describe('formatPlayers', () => {
  it('formats small numbers', () => {
    expect(formatPlayers(95)).toBe('95');
  });

  it('formats thousands with space separator', () => {
    expect(formatPlayers(1512)).toMatch(/1.512/);
  });

  it('formats large numbers', () => {
    expect(formatPlayers(15257)).toMatch(/15.257/);
  });
});
