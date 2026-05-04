import type { ReactNode } from 'react';

import { useT } from '@/i18n';
import { cn } from '@/lib/cn';

import { TOURNAMENT_GRID_COLS } from '../../constants';

const GridCell = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      'py-2 text-(length:--font-size-2xs) font-bold text-foreground',
      className,
    )}
  >
    {children}
  </div>
);

export const ColumnHeaders = () => {
  const t = useT();

  return (
    <div
      aria-hidden="true"
      className={cn(
        TOURNAMENT_GRID_COLS,
        'items-center rounded-md border-b border-border bg-background text-left',
      )}
    >
      <GridCell className="pl-3">{t.columnHeaders.startDate}</GridCell>
      <GridCell>{t.columnHeaders.name}</GridCell>
      <GridCell className="text-center">{t.columnHeaders.limit}</GridCell>
      <GridCell className="text-right">{t.columnHeaders.nbPlayers}</GridCell>
      <GridCell className="text-right">{t.columnHeaders.buyIn}</GridCell>
      <GridCell className="pr-3 text-right">
        {t.columnHeaders.prizepool}
      </GridCell>
    </div>
  );
};
