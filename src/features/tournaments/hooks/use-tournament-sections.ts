import { useMemo } from 'react';

import { tournaments } from '@/data';

import { buildTournamentSections } from '../utils/group-tournaments';

export const useTournamentSections = () => {
  const referenceDate = useMemo(() => {
    const earliest = tournaments.reduce((min, t) => {
      const d = new Date(t.startDate);
      return d < min ? d : min;
    }, new Date(tournaments[0].startDate));
    return earliest;
  }, []);

  const sections = useMemo(() => buildTournamentSections(tournaments), []);

  return { sections, referenceDate };
};
