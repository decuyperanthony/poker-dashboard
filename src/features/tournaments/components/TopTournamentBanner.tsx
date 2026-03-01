import { SECTION_LABELS } from '@/constants';

const TopTournamentBanner = () => (
  <div
    role="row"
    className="bg-wina-banner py-1 text-center text-xs font-bold uppercase tracking-wider text-foreground"
  >
    <div role="cell">{SECTION_LABELS.topTournament}</div>
  </div>
);

export { TopTournamentBanner };
