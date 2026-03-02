import { Button, PageLayout } from '@/components/ui';
import { FILTER_LABELS } from '@/constants';

import { FilterDrawer } from '../components/FilterDrawer';
import { HeroBanner } from '../components/HeroBanner';
import { TournamentList } from '../components/TournamentList';
import { useTripletFilter } from '../hooks/use-triplet-filter';

const HomePage = () => {
  const filter = useTripletFilter();

  return (
    <>
      <PageLayout className="space-y-3">
        <HeroBanner />
        <Button onClick={filter.open} aria-label={FILTER_LABELS.filterButton}>
          {FILTER_LABELS.title}
        </Button>
        <TournamentList />
      </PageLayout>
      <FilterDrawer filter={filter} />
    </>
  );
};

export { HomePage };
