import { formatCurrency } from '../utils/formatters';

type PrizepoolBadgeProps = {
  amount: number;
};

const PrizepoolBadge = ({ amount }: PrizepoolBadgeProps) => (
  <span className="rounded-full bg-background-alt px-1.5 py-0.5 text-2xs font-bold tabular-nums text-wina-accent">
    {formatCurrency(amount)}
  </span>
);

export { PrizepoolBadge };
