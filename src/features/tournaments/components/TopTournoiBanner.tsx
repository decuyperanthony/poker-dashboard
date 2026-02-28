import { SECTION_LABELS } from '@/constants';

const TopTournoiBanner = () => (
  <tr>
    <td
      colSpan={6}
      className="bg-wina-banner py-1 text-center text-xs font-bold uppercase tracking-wider text-foreground"
    >
      {SECTION_LABELS.topTournament}
    </td>
  </tr>
);

export { TopTournoiBanner };
