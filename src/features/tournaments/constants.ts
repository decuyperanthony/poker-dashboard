export const TOURNAMENT_GRID_COLS =
  'grid grid-cols-[4.5rem_1fr_2.5rem_2.5rem_3.5rem_4.5rem]';

export const VIRTUAL_LIST = {
  /** Estimated height in px for a normal tournament row */
  estimatedRowHeight: 57,
  /** Extra top margin in px for TOP TOURNOI banner rows (mt-6.5 = 26px) */
  topBannerExtra: 26,
  /** Gap between rows in px (space-y-2 = 8px) */
  gap: 8,
  /** Number of rows to render above/below the visible area */
  overscan: 5,
} as const;
