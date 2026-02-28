import { useTournamentSections } from '../hooks/use-tournament-sections';

import { ColumnHeaders } from './ColumnHeaders';
import { HeroBanner } from './HeroBanner';
import { TopTournoiBanner } from './TopTournoiBanner';
import { TournamentRow } from './TournamentRow';

const TournamentList = () => {
  const { sections, referenceDate } = useTournamentSections();

  return (
    <div>
      <HeroBanner />
      <table className="w-full table-fixed">
        <caption className="sr-only">Liste des tournois</caption>
        <ColumnHeaders />
        <tbody>
          {sections.map((section, index) =>
            section.type === 'banner' ? (
              <TopTournoiBanner key={`banner-${String(index)}`} />
            ) : (
              <TournamentRow
                key={section.tournament.tournamentId}
                tournament={section.tournament}
                referenceDate={referenceDate}
              />
            ),
          )}
        </tbody>
      </table>
    </div>
  );
};

export { TournamentList };
