import type { ReactNode } from 'react';

import type { Tournament } from '@/data';

import { assets } from '@/constants/assets';
import { FLAG_LABELS, ICON_LABELS, LIMIT_LABELS } from '@/constants';
import { cn } from '@/lib/cn';

import {
  formatCurrency,
  formatPlayers,
  formatTournamentDate,
} from '../utils/formatters';

type TournamentRowProps = {
  tournament: Tournament;
  referenceDate: Date;
};

const Td = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => <td className={cn('py-1.5 align-middle', className)}>{children}</td>;

const TournamentRow = ({ tournament, referenceDate }: TournamentRowProps) => (
  <tr
    className={cn(
      'border-b border-separator text-xs',
      tournament.highlighted && 'bg-wina-highlight',
    )}
  >
    {/* Column 1: Flag + Date */}
    <Td className="pl-2">
      <div className="flex flex-col items-center gap-0.5">
        <img
          src={assets.flags[tournament.flag]}
          alt={FLAG_LABELS[tournament.flag]}
          className="size-5 rounded-sm object-cover"
        />
        <span className="whitespace-nowrap text-2xs text-muted">
          {formatTournamentDate(tournament.startDate, referenceDate)}
        </span>
      </div>
    </Td>

    {/* Column 2: Name + Icons */}
    <Td>
      <div className="flex flex-col gap-0.5">
        <span className="truncate text-xs font-bold leading-tight">
          {tournament.name}
        </span>
        <div className="flex gap-0.5">
          {tournament.icons.map((icon) => (
            <img
              key={icon}
              src={assets.icons[icon]}
              alt={ICON_LABELS[icon]}
              className="size-4"
            />
          ))}
        </div>
      </div>
    </Td>

    {/* Column 3: Limit */}
    <Td className="text-center text-2xs text-muted-foreground">
      <abbr title={LIMIT_LABELS[tournament.limit]} className="no-underline">
        {tournament.limit}
      </abbr>
    </Td>

    {/* Column 4: Players */}
    <Td className="text-right tabular-nums">
      {formatPlayers(tournament.nbPlayers)}
    </Td>

    {/* Column 5: Buy-in */}
    <Td className="text-right tabular-nums">
      {formatCurrency(tournament.buyIn)}
    </Td>

    {/* Column 6: Prizepool */}
    <Td className="pr-2 text-right font-bold tabular-nums text-wina-accent">
      {formatCurrency(tournament.prizepool)}
    </Td>
  </tr>
);

export { TournamentRow };
