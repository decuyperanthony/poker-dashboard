import { useMemo } from 'react';

import { DrawerPreview as Drawer } from '@base-ui/react/drawer';
import { Slider } from '@base-ui/react/slider';

import { Button } from '@/components/ui/button';
import { FILTER, FILTER_LABELS } from '@/constants';

import type { Triplet } from '../utils/find-triplets';

import { TripletCard } from './TripletCard';

type FilterDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  range: [number, number];
  maxTotalBuyIn: number;
  results: Triplet[] | null;
  onRangeChange: (value: readonly number[]) => void;
  onSearch: () => void;
  onReset: () => void;
};

const THUMB_CLASS =
  'size-5 rounded-full border-2 border-wina-accent bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wina-accent';

const ResultsEmpty = () => (
  <p className="py-8 text-center text-sm text-muted">
    {FILTER_LABELS.emptyState}
  </p>
);

const ResultsNone = () => (
  <p className="py-8 text-center text-sm font-medium text-muted">
    {FILTER_LABELS.noResults}
  </p>
);

const FilterDrawer = ({
  isOpen,
  onClose,
  range,
  maxTotalBuyIn,
  results,
  onRangeChange,
  onSearch,
  onReset,
}: FilterDrawerProps) => {
  const referenceDate = useMemo(() => new Date(), []);

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-40 bg-overlay transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:transition-none" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end">
          <Drawer.Popup className="flex h-[85vh] w-full flex-col rounded-t-2xl bg-background px-4 pb-6 pt-3 transition-transform duration-300 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:transition-none">
            <div className="mx-auto mb-4 h-1 w-10 shrink-0 rounded-full bg-border" />

            <Drawer.Title className="mb-4 shrink-0 text-base font-bold text-foreground">
              {FILTER_LABELS.title}
            </Drawer.Title>

            <Slider.Root
              value={range}
              onValueChange={onRangeChange}
              min={0}
              max={maxTotalBuyIn}
              step={1}
              minStepsBetweenValues={1}
              locale="fr-FR"
              format={{
                style: 'currency',
                currency: 'EUR',
                maximumFractionDigits: 0,
              }}
              className="shrink-0"
            >
              <Slider.Value className="block text-center text-sm font-semibold text-foreground">
                {(formattedValues) =>
                  `${formattedValues[0]} – ${formattedValues[1]}`
                }
              </Slider.Value>

              <Slider.Control className="relative mt-3 flex h-5 items-center">
                <Slider.Track className="h-1.5 w-full rounded-full bg-border">
                  <Slider.Indicator className="rounded-full bg-wina-accent" />
                  <Slider.Thumb
                    aria-label={FILTER_LABELS.budgetMinThumb}
                    className={THUMB_CLASS}
                  />
                  <Slider.Thumb
                    aria-label={FILTER_LABELS.budgetMaxThumb}
                    className={THUMB_CLASS}
                  />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>

            <div className="mt-6 shrink-0 space-y-2">
              <Button onClick={onSearch}>{FILTER_LABELS.search}</Button>
              <Button variant="ghost" onClick={onReset}>
                {FILTER_LABELS.reset}
              </Button>
            </div>

            <div
              className="mt-4 min-h-0 flex-1 overflow-y-auto"
              aria-live="polite"
            >
              {results === null && <ResultsEmpty />}

              {results !== null && results.length === 0 && <ResultsNone />}

              {results !== null && results.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted">
                    {FILTER_LABELS.results(results.length)}
                  </p>

                  {results.length >= FILTER.maxResults && (
                    <p className="text-xs text-muted">
                      {FILTER_LABELS.limitReached(FILTER.maxResults)}
                    </p>
                  )}

                  {results.map((triplet, i) => (
                    <TripletCard
                      key={triplet.tournaments
                        .map((t) => t.tournamentId)
                        .join('-')}
                      triplet={triplet}
                      index={i}
                      referenceDate={referenceDate}
                    />
                  ))}
                </div>
              )}
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export { FilterDrawer };
