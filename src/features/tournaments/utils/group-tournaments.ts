import type { Tournament } from '@/data';

export type TournamentSection = {
  tournament: Tournament;
  /** First tournament in a highlighted run — renders the "TOP TOURNOI" banner */
  isFirstHighlighted: boolean;
};

/**
 * Builds a flat list of renderable sections from tournaments,
 * marking the first tournament in each highlighted run.
 */
export const buildTournamentSections = (
  tournaments: Tournament[],
): TournamentSection[] => {
  let inHighlightedGroup = false;

  return tournaments.map((tournament) => {
    const isFirstHighlighted = !!tournament.highlighted && !inHighlightedGroup;
    inHighlightedGroup = !!tournament.highlighted;
    return { tournament, isFirstHighlighted };
  });
};
