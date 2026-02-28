import { type KeyboardEvent, type ReactNode, memo, useState } from 'react';

import { AnimatePresence } from 'framer-motion';

import type { Tournament } from '@/data';

import { assets } from '@/constants/assets';
import {
  FLAG_LABELS,
  ICON_LABELS,
  LIMIT_LABELS,
  REGISTRATION_LABELS,
} from '@/constants';
import { cn } from '@/lib/cn';

import {
  formatCurrency,
  formatPlayers,
  formatTournamentDate,
} from '../utils/formatters';

import { ChipsAnimation } from './ChipsAnimation';
import { RegistrationBadge } from './RegistrationBadge';

type TournamentRowProps = {
  tournament: Tournament;
  referenceDate: Date;
  isRegistered: boolean;
  onToggleRegistration: (tournamentId: number) => void;
};

type TdProps = {
  className?: string;
  children: ReactNode;
  isRegistered?: boolean;
  position?: 'first' | 'middle' | 'last';
};

const Td = ({
  className,
  children,
  isRegistered = false,
  position = 'middle',
}: TdProps) => (
  <td
    className={cn(
      'py-1.5 align-middle',
      isRegistered && 'border-y-2 border-wina-success bg-background-alt',
      isRegistered && position === 'first' && 'rounded-l-lg border-l-2',
      isRegistered && position === 'last' && 'rounded-r-lg border-r-2',
      className,
    )}
  >
    {children}
  </td>
);

const TournamentRow = memo(
  ({
    tournament,
    referenceDate,
    isRegistered,
    onToggleRegistration,
  }: TournamentRowProps) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = () => {
      if (!isRegistered) {
        setIsAnimating(true);
      }
      onToggleRegistration(tournament.tournamentId);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLTableRowElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleClick();
      }
    };

    const ariaLabel = isRegistered
      ? REGISTRATION_LABELS.unregister(tournament.name)
      : REGISTRATION_LABELS.register(tournament.name);

    return (
      <tr
        className={cn(
          'relative cursor-pointer text-xs',
          !isRegistered && 'border-b border-separator',
          !isRegistered && tournament.highlighted && 'bg-wina-highlight',
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="row"
        aria-label={ariaLabel}
      >
        {/* Column 1: Flag + Date */}
        <Td className="pl-2" isRegistered={isRegistered} position="first">
          <div className="relative">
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
            <AnimatePresence>
              {isAnimating && (
                <ChipsAnimation onComplete={() => setIsAnimating(false)} />
              )}
            </AnimatePresence>
          </div>
        </Td>

        {/* Column 2: Name + Icons + Badge */}
        <Td isRegistered={isRegistered}>
          <div className="flex items-start justify-between gap-1">
            <div className="flex min-w-0 flex-col gap-0.5">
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
            <AnimatePresence>
              {isRegistered && <RegistrationBadge />}
            </AnimatePresence>
          </div>
        </Td>

        {/* Column 3: Limit */}
        <Td
          className="text-center text-2xs text-muted-foreground"
          isRegistered={isRegistered}
        >
          <abbr title={LIMIT_LABELS[tournament.limit]} className="no-underline">
            {tournament.limit}
          </abbr>
        </Td>

        {/* Column 4: Players */}
        <Td className="text-right tabular-nums" isRegistered={isRegistered}>
          {formatPlayers(tournament.nbPlayers)}
        </Td>

        {/* Column 5: Buy-in */}
        <Td className="text-right tabular-nums" isRegistered={isRegistered}>
          {formatCurrency(tournament.buyIn)}
        </Td>

        {/* Column 6: Prizepool */}
        <Td
          className="pr-2 text-right font-bold tabular-nums text-wina-accent"
          isRegistered={isRegistered}
          position="last"
        >
          {formatCurrency(tournament.prizepool)}
        </Td>
      </tr>
    );
  },
);

TournamentRow.displayName = 'TournamentRow';

export { TournamentRow };
