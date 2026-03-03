import { useVirtualizer } from '@tanstack/react-virtual';

import { MAIN_CONTENT_ID } from '@/constants';

import type { TournamentSection } from '../../utils';
import { VIRTUAL_LIST } from '../../constants';

/**
 * Virtualises the tournament list using `<main id="main-content">` as the
 * scroll container. Only ~20 rows are rendered in the DOM instead of 2 600+.
 */
export const useVirtualTournamentList = (sections: TournamentSection[]) => {
  const virtualizer = useVirtualizer({
    count: sections.length,
    getScrollElement: () => document.getElementById(MAIN_CONTENT_ID),
    estimateSize: (index) => {
      const base = VIRTUAL_LIST.estimatedRowHeight;
      const extra = sections[index].isFirstHighlighted
        ? VIRTUAL_LIST.topBannerExtra
        : 0;
      return base + extra;
    },
    gap: VIRTUAL_LIST.gap,
    overscan: VIRTUAL_LIST.overscan,
  });

  return virtualizer;
};
