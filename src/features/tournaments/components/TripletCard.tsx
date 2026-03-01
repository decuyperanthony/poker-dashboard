import { FILTER_LABELS } from '@/constants';

import type { Triplet } from '../utils/find-triplets';
import { formatCurrency, formatTournamentDate } from '../utils/formatters';

type TripletCardProps = {
  triplet: Triplet;
  index: number;
  referenceDate: Date;
};

const TripletCard = ({ triplet, index, referenceDate }: TripletCardProps) => (
  <article className="rounded-xl bg-background p-3 shadow-card">
    <header className="mb-2 flex items-center justify-between">
      <span className="text-sm font-bold text-foreground">
        {FILTER_LABELS.tripletTitle(index)}
      </span>
      <span className="text-xs font-semibold text-wina-accent">
        {FILTER_LABELS.totalBuyIn} : {formatCurrency(triplet.totalBuyIn)}
      </span>
    </header>
    <ul className="space-y-1">
      {triplet.tournaments.map((tournament) => (
        <li
          key={tournament.tournamentId}
          className="flex items-center justify-between text-xs"
        >
          <span className="truncate pr-2 font-medium text-foreground">
            {tournament.name}
          </span>
          <span className="shrink-0 text-muted">
            {formatCurrency(tournament.buyIn)} ·{' '}
            {formatTournamentDate(tournament.startDate, referenceDate)}
          </span>
        </li>
      ))}
    </ul>
  </article>
);

export { TripletCard };
