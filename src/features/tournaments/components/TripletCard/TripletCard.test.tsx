import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { Tournament } from '@/data';
import { LocaleProvider } from '@/i18n';

import type { Triplet } from '../../utils';

import { TripletCard } from './TripletCard';

const refDate = new Date('2023-09-18T00:00:00.000Z');

const makeTriplet = (overrides?: {
  names?: [string, string, string];
  buyIns?: [number, number, number];
}): Triplet => {
  const names = overrides?.names ?? ['ALPHA', 'BRAVO', 'CHARLIE'];
  const buyIns = overrides?.buyIns ?? [5, 10, 15];

  const tournaments = names.map(
    (name, i) =>
      ({
        tournamentId: i + 1,
        name,
        limit: 'NLHE',
        startDate: new Date(
          Date.UTC(2023, 8, 18, 10 + i * 2, 0, 0),
        ).toISOString(),
        buyIn: buyIns[i],
        prizepool: 1000,
        nbPlayers: 100,
        flag: 'FR',
        icons: [],
      }) satisfies Tournament,
  ) as [Tournament, Tournament, Tournament];

  return {
    tournaments,
    totalBuyIn: buyIns.reduce((a, b) => a + b, 0),
  };
};

describe('TripletCard', () => {
  it('renders tournament names', () => {
    render(
      <TripletCard triplet={makeTriplet()} index={0} referenceDate={refDate} />,
      { wrapper: LocaleProvider },
    );

    expect(screen.getByText('ALPHA')).toBeInTheDocument();
    expect(screen.getByText('BRAVO')).toBeInTheDocument();
    expect(screen.getByText('CHARLIE')).toBeInTheDocument();
  });

  it('renders total buy-in', () => {
    render(
      <TripletCard
        triplet={makeTriplet({ buyIns: [5, 10, 15] })}
        index={0}
        referenceDate={refDate}
      />,
      { wrapper: LocaleProvider },
    );

    expect(screen.getByText(/30/)).toBeInTheDocument();
  });

  it('renders 1-based index in heading', () => {
    render(
      <TripletCard triplet={makeTriplet()} index={4} referenceDate={refDate} />,
      { wrapper: LocaleProvider },
    );

    expect(screen.getByText('Triplet 5')).toBeInTheDocument();
  });
});
