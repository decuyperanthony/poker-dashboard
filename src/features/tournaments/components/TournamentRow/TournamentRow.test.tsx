import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { Tournament } from '@/data';
import { LocaleProvider } from '@/i18n';

import { TournamentRow } from './TournamentRow';

const refDate = new Date('2023-09-18T00:00:00.000Z');
const noop = vi.fn();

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

const renderRow = (
  overrides?: Partial<Tournament> & {
    isRegistered?: boolean;
    isTopTournament?: boolean;
    onToggleRegistration?: (id: number) => void;
  },
) => {
  const {
    isRegistered,
    isTopTournament,
    onToggleRegistration,
    ...tournamentOverrides
  } = overrides ?? {};

  return render(
    <LocaleProvider>
      <TournamentRow
        tournament={makeTournament(tournamentOverrides)}
        referenceDate={refDate}
        isRegistered={isRegistered ?? false}
        isTopTournament={isTopTournament ?? false}
        onToggleRegistration={onToggleRegistration ?? noop}
      />
    </LocaleProvider>,
  );
};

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

  it('renders icon images with alt text', () => {
    renderRow();
    expect(screen.getByAltText('Knockout')).toBeInTheDocument();
    expect(screen.getByAltText('Re-entry')).toBeInTheDocument();
  });

  it('renders the limit', () => {
    renderRow();
    expect(screen.getByText('NLHE')).toBeInTheDocument();
  });

  it('shows "IN" badge when registered', () => {
    renderRow({ isRegistered: true });
    expect(screen.getByText('IN')).toBeInTheDocument();
  });

  it('does not show "IN" badge when not registered', () => {
    renderRow({ isRegistered: false });
    expect(screen.queryByText('IN')).not.toBeInTheDocument();
  });

  it('calls onToggleRegistration with tournament ID on click', () => {
    const handler = vi.fn();
    renderRow({ tournamentId: 42, onToggleRegistration: handler });

    fireEvent.click(screen.getByRole('button'));

    expect(handler).toHaveBeenCalledWith(42);
  });

  it('has accessible label for registration action', () => {
    renderRow({ isRegistered: false });

    expect(
      screen.getByRole('button', {
        name: /S'inscrire au tournoi TERMINATOR/,
      }),
    ).toBeInTheDocument();
  });

  it('switches accessible label when registered', () => {
    renderRow({ isRegistered: true });

    expect(
      screen.getByRole('button', {
        name: /Se désinscrire du tournoi TERMINATOR/,
      }),
    ).toBeInTheDocument();
  });

  it('announces registration status to screen readers', () => {
    renderRow({ isRegistered: true });

    expect(screen.getByRole('status')).toHaveTextContent('Inscrit');
  });
});
