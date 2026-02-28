import { COLUMN_HEADERS } from '@/constants';

const ColumnHeaders = () => (
  <thead>
    <tr className="bg-background text-left text-[11px] font-semibold uppercase tracking-wide text-white">
      <th scope="col" className="w-[4.5rem] py-1.5 pl-2">
        {COLUMN_HEADERS.startDate}
      </th>
      <th scope="col" className="py-1.5">
        {COLUMN_HEADERS.name}
      </th>
      <th scope="col" className="w-10 py-1.5 text-center">
        {COLUMN_HEADERS.limit}
      </th>
      <th scope="col" className="w-10 py-1.5 text-right">
        {COLUMN_HEADERS.nbPlayers}
      </th>
      <th scope="col" className="w-14 py-1.5 text-right">
        {COLUMN_HEADERS.buyIn}
      </th>
      <th scope="col" className="w-[4.5rem] py-1.5 pr-2 text-right">
        {COLUMN_HEADERS.prizepool}
      </th>
    </tr>
  </thead>
);

export { ColumnHeaders };
