import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { FILTER_LABELS } from '@/constants';

import { FilterDrawer } from './FilterDrawer';

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  range: [0, 750] as [number, number],
  maxTotalBuyIn: 750,
  results: null,
  onRangeChange: vi.fn(),
  onSearch: vi.fn(),
  onReset: vi.fn(),
};

const renderDrawer = (overrides?: Partial<typeof defaultProps>) =>
  render(<FilterDrawer {...defaultProps} {...overrides} />);

describe('FilterDrawer', () => {
  it('renders the title when open', () => {
    renderDrawer();

    expect(
      screen.getByRole('heading', { name: FILTER_LABELS.title }),
    ).toBeInTheDocument();
  });

  it('renders two slider thumbs with aria-labels', () => {
    renderDrawer();

    expect(
      screen.getByRole('slider', { name: FILTER_LABELS.budgetMinThumb }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('slider', { name: FILTER_LABELS.budgetMaxThumb }),
    ).toBeInTheDocument();
  });

  it('renders search and reset buttons', () => {
    renderDrawer();

    expect(
      screen.getByRole('button', { name: FILTER_LABELS.search }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: FILTER_LABELS.reset }),
    ).toBeInTheDocument();
  });

  it('calls onSearch when search button is clicked', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    renderDrawer({ onSearch });

    await user.click(
      screen.getByRole('button', { name: FILTER_LABELS.search }),
    );

    expect(onSearch).toHaveBeenCalledOnce();
  });

  it('calls onReset when reset button is clicked', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    renderDrawer({ onReset });

    await user.click(screen.getByRole('button', { name: FILTER_LABELS.reset }));

    expect(onReset).toHaveBeenCalledOnce();
  });

  it('shows empty state before search', () => {
    renderDrawer();

    expect(screen.getByText(FILTER_LABELS.emptyState)).toBeInTheDocument();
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

    expect(screen.getByText(FILTER_LABELS.results(1))).toBeInTheDocument();
  });

  it('shows no results message when results is empty', () => {
    renderDrawer({ results: [] });

    expect(screen.getByText(FILTER_LABELS.noResults)).toBeInTheDocument();
  });
});
