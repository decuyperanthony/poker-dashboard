import { SECTION_LABELS } from '@/constants';

import { useRegistration } from '../hooks/use-registration';
import { useTournamentSections } from '../hooks/use-tournament-sections';

import { ColumnHeaders } from './ColumnHeaders';
import { HeroBanner } from './HeroBanner';
import { TopTournoiBanner } from './TopTournoiBanner';
import { TournamentRow } from './TournamentRow';

const TournamentList = () => {
  const { sections, referenceDate } = useTournamentSections();
  const { registeredIds, toggleRegistration } = useRegistration();

  return (
    <>
      <HeroBanner />
      <table className="w-full table-fixed">
        <caption className="sr-only">
          {SECTION_LABELS.tournamentListCaption}
        </caption>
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
                isRegistered={registeredIds.has(
                  section.tournament.tournamentId,
                )}
                onToggleRegistration={toggleRegistration}
              />
            ),
          )}
        </tbody>
      </table>
    </>
  );
};

export { TournamentList };
