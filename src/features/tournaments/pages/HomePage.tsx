import { Button, PageLayout } from '@/components/ui';
import { useT } from '@/i18n';

import { FilterDrawer } from '../components/FilterDrawer';
import { HeroBanner } from '../components/HeroBanner';
import { TournamentList } from '../components/TournamentList';
import { useTournamentSections } from '../hooks/use-tournament-sections';
import { useTripletFilter } from '../hooks/use-triplet-filter';

const HomePage = () => {
  const t = useT();
  const { referenceDate } = useTournamentSections();
  const filter = useTripletFilter();

  return (
    <>
      <PageLayout className="space-y-3">
        <HeroBanner />
        <TournamentList />
      </PageLayout>
      <div className="pointer-events-none fixed inset-x-0 bottom-16 z-30 mx-auto flex max-w-105 justify-end px-3">
        <Button
          onClick={filter.open}
          aria-label={t.filterLabels.filterButton}
          className="pointer-events-auto ml-auto w-auto rounded-full px-5 py-3 shadow-lg"
        >
          {t.filterLabels.title}
        </Button>
      </div>
      <FilterDrawer filter={filter} referenceDate={referenceDate} />
    </>
  );
};

export { HomePage };
