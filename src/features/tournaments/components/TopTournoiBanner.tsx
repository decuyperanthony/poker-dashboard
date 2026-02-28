import { SECTION_LABELS } from '@/constants';

const TopTournoiBanner = () => (
  <tr>
    <td
      colSpan={6}
      className="bg-wina-yellow py-1 text-center text-xs font-bold uppercase tracking-wider text-black"
    >
      {SECTION_LABELS.topTournament}
    </td>
  </tr>
);

export { TopTournoiBanner };
