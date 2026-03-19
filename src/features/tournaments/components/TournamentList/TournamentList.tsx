import { useT } from '@/i18n';

import { useRegistration } from '../../hooks/use-registration';
import { useTournamentSections } from '../../hooks/use-tournament-sections';
import { useVirtualTournamentList } from '../../hooks/use-virtual-tournament-list';

import { ColumnHeaders } from '../ColumnHeaders';
import { TournamentRow } from '../TournamentRow';

export const TournamentList = () => {
  const t = useT();
  const { sections, referenceDate } = useTournamentSections();
  const { registeredIds, toggleRegistration } = useRegistration();
  const virtualizer = useVirtualTournamentList(sections);

  return (
    <section
      aria-label={t.sectionLabels.tournamentListCaption}
      className="space-y-2"
    >
      <ColumnHeaders />
      <div
        role="list"
        className="relative w-full"
        style={{ height: virtualizer.getTotalSize() }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const section = sections[virtualItem.index];
          return (
            <div
              key={section.tournament.tournamentId}
              role="listitem"
              className="absolute left-0 top-0 w-full"
              style={{ transform: `translateY(${virtualItem.start}px)` }}
              ref={virtualizer.measureElement}
              data-index={virtualItem.index}
            >
              <TournamentRow
                tournament={section.tournament}
                referenceDate={referenceDate}
                isRegistered={registeredIds.has(
                  section.tournament.tournamentId,
                )}
                isTopTournament={section.isFirstHighlighted}
                onToggleRegistration={toggleRegistration}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
