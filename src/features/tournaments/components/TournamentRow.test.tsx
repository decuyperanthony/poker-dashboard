import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { Tournament } from '@/data';

import { TournamentRow } from './TournamentRow';

const refDate = new Date('2023-09-18T00:00:00.000Z');

const makeTournament = (overrides?: Partial<Tournament>): Tournament => ({
  tournamentId: 1,
  name: 'TERMINATOR',
  limit: 'NLHE',
  startDate: '2023-09-18T14:00:00.000Z',
  buyIn: 10,
  prizepool: 7376,
  nbPlayers: 737,
  flag: 'DE',
  icons: ['ko', 'ree'],
  highlighted: true,
  ...overrides,
});

const renderRow = (overrides?: Partial<Tournament>) =>
  render(
    <table>
      <tbody>
        <TournamentRow
          tournament={makeTournament(overrides)}
          referenceDate={refDate}
        />
      </tbody>
    </table>,
  );

describe('TournamentRow', () => {
  it('renders the tournament name', () => {
    renderRow();
    expect(screen.getByText('TERMINATOR')).toBeInTheDocument();
  });

  it('renders the flag with accessible alt text', () => {
    renderRow();
    expect(screen.getByAltText('Allemagne')).toBeInTheDocument();
  });

  it('renders the formatted date', () => {
    renderRow();
    expect(screen.getByText('Auj. 14:00')).toBeInTheDocument();
  });

  it('renders the prizepool in red', () => {
    renderRow();
    const cell = screen.getByText(/7.376 €/);
    expect(cell).toHaveClass('text-wina-red');
  });

  it('renders icon images with alt text', () => {
    renderRow();
    expect(screen.getByAltText('Knockout')).toBeInTheDocument();
    expect(screen.getByAltText('Re-entry')).toBeInTheDocument();
  });

  it('renders the limit', () => {
    renderRow();
    expect(screen.getByText('NLHE')).toBeInTheDocument();
  });
});
