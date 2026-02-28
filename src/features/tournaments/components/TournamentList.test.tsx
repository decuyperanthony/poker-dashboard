import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { COLUMN_HEADERS, SECTION_LABELS } from '@/constants';

import { TournamentList } from './TournamentList';

describe('TournamentList', () => {
  it('renders the hero banner', () => {
    render(<TournamentList />);
    expect(screen.getByAltText('Tournois')).toBeInTheDocument();
  });

  it('renders column headers', () => {
    render(<TournamentList />);
    expect(screen.getByText(COLUMN_HEADERS.startDate)).toBeInTheDocument();
    expect(screen.getByText(COLUMN_HEADERS.name)).toBeInTheDocument();
    expect(screen.getByText(COLUMN_HEADERS.prizepool)).toBeInTheDocument();
  });

  it('renders TOP TOURNOI banner', () => {
    render(<TournamentList />);
    expect(
      screen.getAllByText(SECTION_LABELS.topTournament).length,
    ).toBeGreaterThan(0);
  });

  it('renders tournament rows', () => {
    render(<TournamentList />);
    // First tournament in data is "Monster Stack"
    expect(screen.getAllByText('Monster Stack').length).toBeGreaterThan(0);
  });
});
