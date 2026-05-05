import { PageLayout, Typography } from '@/components/ui';
import { useT } from '@/i18n';

const ProfilePage = () => {
  const t = useT();

  return (
    <PageLayout className="space-y-6 p-4">
      <div className="space-y-4">
        <Typography as="h1" variant="title" className="text-2xl">
          {t.profileLabels.title}
        </Typography>

        <div className="space-y-3 rounded-lg border border-border bg-card p-4">
          <div className="space-y-1">
            <Typography variant="label" color="muted">
              {t.profileLabels.username}
            </Typography>
            <Typography variant="body">PokerPro123</Typography>
          </div>

          <div className="space-y-1">
            <Typography variant="label" color="muted">
              {t.profileLabels.email}
            </Typography>
            <Typography variant="body">player@pokerstars.com</Typography>
          </div>

          <div className="space-y-1">
            <Typography variant="label" color="muted">
              {t.profileLabels.memberSince}
            </Typography>
            <Typography variant="body">January 2024</Typography>
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-card p-4">
          <Typography variant="subtitle">{t.profileLabels.statistics}</Typography>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Typography variant="label" color="muted">
                {t.profileLabels.tournamentsPlayed}
              </Typography>
              <Typography variant="emphasis">127</Typography>
            </div>

            <div className="space-y-1">
              <Typography variant="label" color="muted">
                {t.profileLabels.totalWinnings}
              </Typography>
              <Typography variant="emphasis" color="accent">
                €3,450
              </Typography>
            </div>

            <div className="space-y-1">
              <Typography variant="label" color="muted">
                {t.profileLabels.registered}
              </Typography>
              <Typography variant="emphasis">8</Typography>
            </div>

            <div className="space-y-1">
              <Typography variant="label" color="muted">
                {t.profileLabels.winRate}
              </Typography>
              <Typography variant="emphasis">12%</Typography>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export { ProfilePage };
