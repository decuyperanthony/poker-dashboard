import { Typography } from '@/components/ui';
import { useT } from '@/i18n';

import {
  type Triplet,
  formatCurrency,
  formatTournamentDate,
} from '../../utils';

type TripletCardProps = {
  triplet: Triplet;
  index: number;
  referenceDate: Date;
};

export const TripletCard = ({
  triplet,
  index,
  referenceDate,
}: TripletCardProps) => {
  const t = useT();

  return (
    <article className="space-y-2 rounded-xl bg-background p-3 shadow-card">
      <header className="flex items-center justify-between">
        <Typography as="span" variant="subtitle">
          {t.filterLabels.tripletTitle(index)}
        </Typography>
        <Typography as="span" variant="caption-semibold" color="accent">
          {t.filterLabels.totalBuyIn} : {formatCurrency(triplet.totalBuyIn)}
        </Typography>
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
              {formatTournamentDate(
                tournament.startDate,
                referenceDate,
                t.dateLabels,
              )}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
};
