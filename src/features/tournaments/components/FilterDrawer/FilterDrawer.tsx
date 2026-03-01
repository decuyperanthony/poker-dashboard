import { useMemo } from 'react';

import { DrawerPreview as Drawer } from '@base-ui/react/drawer';
import { Slider } from '@base-ui/react/slider';

import { Button, Typography } from '@/components/ui';
import { FILTER, FILTER_LABELS } from '@/constants';

import type { TripletFilter } from '../../hooks/use-triplet-filter';
import { formatCurrency } from '../../utils';

import { TripletCard } from '../TripletCard';

type FilterDrawerProps = {
  filter: TripletFilter;
};

const SliderThumb = ({ 'aria-label': ariaLabel }: { 'aria-label': string }) => (
  <Slider.Thumb
    aria-label={ariaLabel}
    className="size-5 rounded-full border-2 border-wina-accent bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wina-accent"
  />
);

export const FilterDrawer = ({ filter }: FilterDrawerProps) => {
  const referenceDate = useMemo(() => new Date(), []);

  return (
    <Drawer.Root
      open={filter.isOpen}
      onOpenChange={(open) => !open && filter.close()}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-40 bg-overlay transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:transition-none" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end">
          <Drawer.Popup className="flex h-[85vh] w-full flex-col gap-4 rounded-t-2xl bg-background px-4 pb-6 pt-3 transition-transform duration-300 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:transition-none">
            <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border" />

            <Drawer.Title className="shrink-0 text-base font-bold text-foreground">
              {FILTER_LABELS.title}
            </Drawer.Title>

            <Slider.Root
              value={filter.range}
              onValueChange={filter.setRange}
              min={0}
              max={filter.maxTotalBuyIn}
              step={1}
              minStepsBetweenValues={1}
              className="shrink-0 space-y-3"
            >
              <Slider.Value className="block text-center text-sm font-semibold text-foreground">
                {(_, values) =>
                  `${formatCurrency(values[0])} – ${formatCurrency(values[1])}`
                }
              </Slider.Value>

              <Slider.Control className="relative flex h-5 items-center">
                <Slider.Track className="h-1.5 w-full rounded-full bg-border">
                  <Slider.Indicator className="rounded-full bg-wina-accent" />
                  <SliderThumb aria-label={FILTER_LABELS.budgetMinThumb} />
                  <SliderThumb aria-label={FILTER_LABELS.budgetMaxThumb} />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>

            <div className="shrink-0 space-y-2 pt-2">
              <Button onClick={filter.search}>{FILTER_LABELS.search}</Button>
              <Button variant="ghost" onClick={filter.reset}>
                {FILTER_LABELS.reset}
              </Button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto" aria-live="polite">
              {filter.results === null && (
                <Typography color="muted" className="py-8 text-center">
                  {FILTER_LABELS.emptyState}
                </Typography>
              )}

              {filter.results !== null && filter.results.length === 0 && (
                <Typography
                  variant="label"
                  color="muted"
                  className="py-8 text-center"
                >
                  {FILTER_LABELS.noResults}
                </Typography>
              )}

              {filter.results !== null && filter.results.length > 0 && (
                <div className="space-y-3">
                  <Typography variant="label" color="muted">
                    {FILTER_LABELS.results(filter.results.length)}
                  </Typography>

                  {filter.results.length >= FILTER.maxResults && (
                    <Typography variant="caption" color="muted">
                      {FILTER_LABELS.limitReached(FILTER.maxResults)}
                    </Typography>
                  )}

                  {filter.results.map((triplet, i) => (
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

