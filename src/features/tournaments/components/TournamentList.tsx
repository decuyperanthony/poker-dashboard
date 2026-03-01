import { SECTION_LABELS } from '@/constants';

import { useRegistration } from '../hooks/use-registration';
import { useTournamentSections } from '../hooks/use-tournament-sections';

import { ColumnHeaders } from './ColumnHeaders';
import { TournamentRow } from './TournamentRow';

const TournamentList = () => {
  const { sections, referenceDate } = useTournamentSections();
  const { registeredIds, toggleRegistration } = useRegistration();

  return (
    <div
      role="table"
      aria-label={SECTION_LABELS.tournamentListCaption}
      className="space-y-2"
    >
      <div role="rowgroup">
        <ColumnHeaders />
      </div>
      <div role="rowgroup" className="space-y-2">
        {sections.map((section) => (
          <TournamentRow
            key={section.tournament.tournamentId}
            tournament={section.tournament}
            referenceDate={referenceDate}
            isRegistered={registeredIds.has(section.tournament.tournamentId)}
            isTopTournament={section.isFirstHighlighted}
            onToggleRegistration={toggleRegistration}
          />
        ))}
      </div>
    </div>
  );
};

export { TournamentList };
