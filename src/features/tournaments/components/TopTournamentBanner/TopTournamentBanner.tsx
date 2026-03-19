import { SECTION_LABELS } from '@/constants';

export const TopTournamentBanner = () => (
  <div
    role="row"
    className="bg-brand-banner py-1 text-center text-xs font-bold uppercase tracking-wider text-foreground"
  >
    <div role="cell">{SECTION_LABELS.topTournament}</div>
  </div>
);
