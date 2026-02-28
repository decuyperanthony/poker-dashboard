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
  <th scope="col" className={cn('py-1.5', className)}>
    {children}
  </th>
);

const ColumnHeaders = () => (
  <thead>
    <tr className="bg-background text-left text-xs font-semibold uppercase tracking-wide text-white">
      <Th className="w-[4.5rem] pl-2">{COLUMN_HEADERS.startDate}</Th>
      <Th>{COLUMN_HEADERS.name}</Th>
      <Th className="w-10 text-center">{COLUMN_HEADERS.limit}</Th>
      <Th className="w-10 text-right">{COLUMN_HEADERS.nbPlayers}</Th>
      <Th className="w-14 text-right">{COLUMN_HEADERS.buyIn}</Th>
      <Th className="w-[4.5rem] pr-2 text-right">{COLUMN_HEADERS.prizepool}</Th>
    </tr>
  </thead>
);

export { ColumnHeaders };
