import type { Tournament } from '@/data';

export type TournamentSection =
  | { type: 'banner' }
  | { type: 'row'; tournament: Tournament };

/**
 * Groups tournaments into sections, inserting a "TOP TOURNOI" banner
 * before each consecutive run of highlighted tournaments.
 */
export const groupTournaments = (
  tournaments: ReadonlyArray<Tournament>,
): TournamentSection[] => {
  const sections: TournamentSection[] = [];
  let inHighlightedGroup = false;

  for (const tournament of tournaments) {
    if (tournament.highlighted) {
      if (!inHighlightedGroup) {
        sections.push({ type: 'banner' });
        inHighlightedGroup = true;
      }
    } else {
      inHighlightedGroup = false;
    }

    sections.push({ type: 'row', tournament });
  }

  return sections;
};
