import type { Flag } from '@/data';

import { assets } from '@/constants/assets';
import { useT } from '@/i18n';

type FlagBadgeProps = {
  flag: Flag;
};

export const FlagBadge = ({ flag }: FlagBadgeProps) => {
  const t = useT();

  return (
    <div className="rounded-full bg-background-alt px-2 py-0.5 shadow-card">
      <img
        src={assets.flags[flag]}
        alt={t.flagLabels[flag]}
        className="size-3.5 rounded-sm object-cover"
      />
    </div>
  );
};
