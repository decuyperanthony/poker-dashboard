import { Button } from '@/components/ui/button';
import { FILTER_LABELS } from '@/constants';

import { FilterDrawer } from '../components/FilterDrawer';
import { HeroBanner } from '../components/HeroBanner';
import { TournamentList } from '../components/TournamentList';
import { useTripletFilter } from '../hooks/use-triplet-filter';

const HomePage = () => {
  const filter = useTripletFilter();

  return (
    <div className="mx-auto max-w-105 space-y-3">
      <HeroBanner />
      <Button onClick={filter.open} aria-label={FILTER_LABELS.filterButton}>
        {FILTER_LABELS.title}
      </Button>
      <TournamentList />
      <FilterDrawer
        isOpen={filter.isOpen}
        onClose={filter.close}
        range={filter.range}
        maxTotalBuyIn={filter.maxTotalBuyIn}
        results={filter.results}
        onRangeChange={filter.setRange}
        onSearch={filter.search}
        onReset={filter.reset}
      />
    </div>
  );
};

export { HomePage };
