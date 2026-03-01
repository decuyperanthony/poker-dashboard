import type { ReactNode } from 'react';

import { COLUMN_HEADERS } from '@/constants';
import { cn } from '@/lib/cn';

const GRID_COLS = 'grid grid-cols-[4.5rem_1fr_2.5rem_2.5rem_3.5rem_4.5rem]';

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

const ColumnHeaders = () => (
  <div
    aria-hidden="true"
    className={cn(
      GRID_COLS,
      'items-center rounded-md border-b border-border bg-background text-left',
    )}
  >
    <GridCell className="pl-3">{COLUMN_HEADERS.startDate}</GridCell>
    <GridCell>{COLUMN_HEADERS.name}</GridCell>
    <GridCell className="text-center">{COLUMN_HEADERS.limit}</GridCell>
    <GridCell className="text-right">{COLUMN_HEADERS.nbPlayers}</GridCell>
    <GridCell className="text-right">{COLUMN_HEADERS.buyIn}</GridCell>
    <GridCell className="pr-3 text-right">{COLUMN_HEADERS.prizepool}</GridCell>
  </div>
);

export { ColumnHeaders, GRID_COLS };
