import type { Flag } from '@/data';

import { assets } from '@/constants/assets';
import { FLAG_LABELS } from '@/constants';

type FlagBadgeProps = {
  flag: Flag;
};

const FlagBadge = ({ flag }: FlagBadgeProps) => (
  <div className="rounded-full bg-background-alt px-2 py-0.5 shadow-card">
    <img
      src={assets.flags[flag]}
      alt={FLAG_LABELS[flag]}
      className="size-3.5 rounded-sm object-cover"
    />
  </div>
);

export { FlagBadge };
