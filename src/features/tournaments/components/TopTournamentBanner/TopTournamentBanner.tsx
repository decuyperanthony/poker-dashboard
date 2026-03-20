import { useT } from '@/i18n';

export const TopTournamentBanner = () => {
  const t = useT();

  return (
    <div
      role="row"
      className="bg-brand-banner py-1 text-center text-xs font-bold uppercase tracking-wider text-foreground"
    >
      <div role="cell">{t.sectionLabels.topTournament}</div>
    </div>
  );
};
