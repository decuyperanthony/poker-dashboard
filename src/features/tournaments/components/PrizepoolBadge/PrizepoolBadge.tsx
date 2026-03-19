import { formatCurrency } from '../../utils';

type PrizepoolBadgeProps = {
  amount: number;
};

export const PrizepoolBadge = ({ amount }: PrizepoolBadgeProps) => (
  <span className="rounded-full bg-background-alt px-1.5 py-0.5 text-2xs font-bold tabular-nums text-brand-accent">
    {formatCurrency(amount)}
  </span>
);
