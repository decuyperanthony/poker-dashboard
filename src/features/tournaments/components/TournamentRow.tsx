import { type KeyboardEvent, type ReactNode, memo } from 'react';

import { AnimatePresence } from 'framer-motion';

import type { Tournament } from '@/data';

import { assets } from '@/constants/assets';
import {
  FLAG_LABELS,
  ICON_LABELS,
  LIMIT_LABELS,
  REGISTRATION_LABELS,
  SECTION_LABELS,
} from '@/constants';
import { cn } from '@/lib/cn';

import {
  formatCurrency,
  formatPlayers,
  formatTournamentDate,
} from '../utils/formatters';

import { useChipAnimation } from '../hooks/use-chip-animation';
import { GRID_COLS } from './ColumnHeaders';
import { FlagBadge } from './FlagBadge';
import { PrizepoolBadge } from './PrizepoolBadge';
import { RegistrationBadge } from './RegistrationBadge';

type TournamentRowProps = {
  tournament: Tournament;
  referenceDate: Date;
  isRegistered: boolean;
  isTopTournament: boolean;
  onToggleRegistration: (tournamentId: number) => void;
};

const Cell = ({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) => (
  <div role="gridcell" className={cn('text-muted-foreground', className)}>
    {children}
  </div>
);

const CardTitle = ({
  name,
  isRegistered,
}: Pick<Tournament, 'name'> & Pick<TournamentRowProps, 'isRegistered'>) => (
  <div className="relative min-w-0 flex-1">
    <span className="block truncate pr-12 text-sm font-bold leading-tight">
      {name}
    </span>
    <div className="absolute right-0 top-1/2 -translate-y-1/2">
      <AnimatePresence>{isRegistered && <RegistrationBadge />}</AnimatePresence>
    </div>
  </div>
);

const CardDetails = ({
  tournament,
  referenceDate,
}: {
  tournament: Tournament;
  referenceDate: Date;
}) => (
  <>
    <Cell className="pl-1.5 text-left">
      <span className="whitespace-nowrap font-semibold text-3xs text-foreground">
        {formatTournamentDate(tournament.startDate, referenceDate)}
      </span>
    </Cell>

    <Cell className="flex items-center gap-0.5">
      {tournament.icons.map((icon) => (
        <img
          key={icon}
          src={assets.icons[icon]}
          alt={ICON_LABELS[icon]}
          className="size-2.5 rounded-xs"
        />
      ))}
    </Cell>

    <Cell className="text-center text-2xs">
      <abbr title={LIMIT_LABELS[tournament.limit]} className="no-underline">
        {tournament.limit}
      </abbr>
    </Cell>

    <Cell className="text-right tabular-nums">
      {formatPlayers(tournament.nbPlayers)}
    </Cell>

    <Cell className="text-right tabular-nums">
      {formatCurrency(tournament.buyIn)}
    </Cell>

    <Cell className="pr-1.5 text-right">
      <PrizepoolBadge amount={tournament.prizepool} />
    </Cell>
  </>
);

const TournamentRow = memo(
  ({
    tournament,
    referenceDate,
    isRegistered,
    isTopTournament,
    onToggleRegistration,
  }: TournamentRowProps) => {
    const { triggerAnimation, AnimationOverlay } = useChipAnimation();

    const handleClick = () => {
      if (!isRegistered) {
        triggerAnimation();
      }
      onToggleRegistration(tournament.tournamentId);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleClick();
      }
    };

    const countryName = FLAG_LABELS[tournament.flag];
    const actionLabel = isRegistered
      ? REGISTRATION_LABELS.unregister(tournament.name)
      : REGISTRATION_LABELS.register(tournament.name);
    const ariaLabel = `${actionLabel} — ${countryName}`;

    return (
      <div className={cn('relative', isTopTournament && 'mt-6.5')}>
        {isTopTournament && (
          <div className="absolute inset-x-0 -top-4.5 rounded-xl bg-wina-banner px-3 pb-5 pt-0.5 text-xs font-bold uppercase tracking-wider text-foreground">
            {SECTION_LABELS.topTournament}
          </div>
        )}
        <div
          role="row"
          className={cn(
            GRID_COLS,
            'relative cursor-pointer rounded-xl bg-background pt-8 pb-1 text-xs shadow-card',
            isRegistered && 'ring-2 ring-wina-success',
          )}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-label={ariaLabel}
        >
          <div
            aria-hidden="true"
            className="absolute -left-1.5 right-1.5 top-1 flex items-center gap-3"
          >
            <FlagBadge flag={tournament.flag} />
            <CardTitle name={tournament.name} isRegistered={isRegistered} />
          </div>
          <div role="gridcell" className="sr-only">
            <span role="status" aria-live="polite">
              {isRegistered ? REGISTRATION_LABELS.registered : ''}
            </span>
          </div>
          {AnimationOverlay}
          <CardDetails tournament={tournament} referenceDate={referenceDate} />
        </div>
      </div>
    );
  },
);

TournamentRow.displayName = 'TournamentRow';

export { TournamentRow };
