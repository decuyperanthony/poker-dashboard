import type { Tournament } from '@/data';

import { assets } from '@/constants/assets';
import { FLAG_LABELS, ICON_LABELS, LIMIT_LABELS } from '@/constants';
import { cn } from '@/lib/cn';

import {
  formatCurrency,
  formatPlayers,
  formatTournamentDate,
} from '../utils/formatters';

type TournamentRowProps = {
  tournament: Tournament;
  referenceDate: Date;
};

const TournamentRow = ({ tournament, referenceDate }: TournamentRowProps) => {
  const {
    name,
    flag,
    startDate,
    limit,
    nbPlayers,
    buyIn,
    prizepool,
    icons,
    highlighted,
  } = tournament;

  return (
    <tr
      className={cn(
        'border-b border-gray-200 text-xs',
        highlighted && 'bg-wina-highlight',
      )}
    >
      {/* Column 1: Flag + Date */}
      <td className="py-1.5 pl-2 align-middle">
        <div className="flex flex-col items-center gap-0.5">
          <img
            src={assets.flags[flag]}
            alt={FLAG_LABELS[flag]}
            className="size-5 rounded-sm object-cover"
          />
          <span className="whitespace-nowrap text-[10px] text-gray-500">
            {formatTournamentDate(startDate, referenceDate)}
          </span>
        </div>
      </td>

      {/* Column 2: Name + Icons */}
      <td className="py-1.5 align-middle">
        <div className="flex flex-col gap-0.5">
          <span className="truncate text-xs font-bold leading-tight">
            {name}
          </span>
          <div className="flex gap-0.5">
            {icons.map((icon) => (
              <img
                key={icon}
                src={assets.icons[icon]}
                alt={ICON_LABELS[icon]}
                className="size-4"
              />
            ))}
          </div>
        </div>
      </td>

      {/* Column 3: Limit */}
      <td className="py-1.5 text-center align-middle text-[10px] text-gray-600">
        <abbr title={LIMIT_LABELS[limit]} className="no-underline">
          {limit}
        </abbr>
      </td>

      {/* Column 4: Players */}
      <td className="py-1.5 text-right align-middle tabular-nums">
        {formatPlayers(nbPlayers)}
      </td>

      {/* Column 5: Buy-in */}
      <td className="py-1.5 text-right align-middle tabular-nums">
        {formatCurrency(buyIn)}
      </td>

      {/* Column 6: Prizepool */}
      <td className="py-1.5 pr-2 text-right align-middle font-bold tabular-nums text-wina-red">
        {formatCurrency(prizepool)}
      </td>
    </tr>
  );
};

export { TournamentRow };
