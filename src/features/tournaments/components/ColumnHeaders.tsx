import type { ReactNode } from 'react';

import { COLUMN_HEADERS } from '@/constants';
import { cn } from '@/lib/cn';

const Th = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    role="columnheader"
    className={cn(
      'py-2 font-bold text-foreground',
      'text-(length:--font-size-2xs)',
      className,
    )}
  >
    {children}
  </div>
);

const GRID_COLS = 'grid grid-cols-[4.5rem_1fr_2.5rem_2.5rem_3.5rem_4.5rem]';

const ColumnHeaders = () => (
  <div
    role="row"
    className={cn(
      GRID_COLS,
      'items-center rounded-md border-b border-border bg-background text-left',
    )}
  >
    <Th className="pl-3">{COLUMN_HEADERS.startDate}</Th>
    <Th>{COLUMN_HEADERS.name}</Th>
    <Th className="text-center">{COLUMN_HEADERS.limit}</Th>
    <Th className="text-right">{COLUMN_HEADERS.nbPlayers}</Th>
    <Th className="text-right">{COLUMN_HEADERS.buyIn}</Th>
    <Th className="pr-3 text-right">{COLUMN_HEADERS.prizepool}</Th>
  </div>
);

export { ColumnHeaders, GRID_COLS };
