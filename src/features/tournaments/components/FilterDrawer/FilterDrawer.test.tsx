import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { LocaleProvider } from '@/i18n';
import { fr } from '@/i18n/locales';

import type { TripletFilter } from '../../hooks/use-triplet-filter';

import { FilterDrawer } from './FilterDrawer';

const makeFilter = (overrides?: Partial<TripletFilter>): TripletFilter => ({
  isOpen: true,
  range: [0, 750],
  maxTotalBuyIn: 750,
  results: null,
  setRange: vi.fn(),
  search: vi.fn(),
  reset: vi.fn(),
  open: vi.fn(),
  close: vi.fn(),
  ...overrides,
});

const referenceDate = new Date('2023-09-18T00:00:00.000Z');

const renderDrawer = (overrides?: Partial<TripletFilter>) =>
  render(
    <LocaleProvider>
      <FilterDrawer
        filter={makeFilter(overrides)}
        referenceDate={referenceDate}
      />
    </LocaleProvider>,
  );

describe('FilterDrawer', () => {
  it('renders the title when open', () => {
    renderDrawer();

    expect(
      screen.getByRole('heading', { name: fr.filterLabels.title }),
    ).toBeInTheDocument();
  });

  it('renders two slider thumbs with aria-labels', () => {
    renderDrawer();

    expect(
      screen.getByRole('slider', { name: fr.filterLabels.budgetMinThumb }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('slider', { name: fr.filterLabels.budgetMaxThumb }),
    ).toBeInTheDocument();
  });

  it('renders search and reset buttons', () => {
    renderDrawer();

    expect(
      screen.getByRole('button', { name: fr.filterLabels.search }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: fr.filterLabels.reset }),
    ).toBeInTheDocument();
  });

  it('calls search when search button is clicked', async () => {
    const user = userEvent.setup();
    const search = vi.fn();

    renderDrawer({ search });

    await user.click(
      screen.getByRole('button', { name: fr.filterLabels.search }),
    );

    expect(search).toHaveBeenCalledOnce();
  });

  it('calls reset when reset button is clicked', async () => {
    const user = userEvent.setup();
    const reset = vi.fn();

    renderDrawer({ reset });

    await user.click(
      screen.getByRole('button', { name: fr.filterLabels.reset }),
    );

    expect(reset).toHaveBeenCalledOnce();
  });

  it('shows empty state before search', () => {
    renderDrawer();

    expect(screen.getByText(fr.filterLabels.emptyState)).toBeInTheDocument();
  });

  it('shows results when provided', () => {
    const results = [
      {
        tournaments: [
          {
            tournamentId: 1,
            name: 'T1',
            limit: 'NLHE' as const,
            startDate: '2023-09-18T10:00:00.000Z',
            buyIn: 5,
            prizepool: 100,
            nbPlayers: 10,
            flag: 'FR' as const,
            icons: [],
          },
          {
            tournamentId: 2,
            name: 'T2',
            limit: 'NLHE' as const,
            startDate: '2023-09-18T12:00:00.000Z',
            buyIn: 10,
            prizepool: 200,
            nbPlayers: 20,
            flag: 'FR' as const,
            icons: [],
          },
          {
            tournamentId: 3,
            name: 'T3',
            limit: 'NLHE' as const,
            startDate: '2023-09-18T14:00:00.000Z',
            buyIn: 15,
            prizepool: 300,
            nbPlayers: 30,
            flag: 'FR' as const,
            icons: [],
          },
        ] as [
          (typeof results)[0]['tournaments'][0],
          (typeof results)[0]['tournaments'][0],
          (typeof results)[0]['tournaments'][0],
        ],
        totalBuyIn: 30,
      },
    ];

    renderDrawer({ results });

    expect(screen.getByText(fr.filterLabels.results(1))).toBeInTheDocument();
  });

  it('shows no results message when results is empty', () => {
    renderDrawer({ results: [] });

    expect(screen.getByText(fr.filterLabels.noResults)).toBeInTheDocument();
  });
});
