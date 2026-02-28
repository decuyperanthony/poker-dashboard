import { DATE_LABELS } from '@/constants';

const MS_PER_DAY = 86_400_000;

const currencyFormatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
});

const playersFormatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
});

const padTwo = (n: number) => String(n).padStart(2, '0');

/**
 * Returns the calendar-day difference between two dates (UTC midnight).
 * Positive means `date` is in the future relative to `reference`.
 */
const calendarDayDiff = (date: Date, reference: Date): number => {
  const dateUTC = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
  );
  const refUTC = Date.UTC(
    reference.getUTCFullYear(),
    reference.getUTCMonth(),
    reference.getUTCDate(),
  );
  return Math.round((dateUTC - refUTC) / MS_PER_DAY);
};

export const formatTournamentDate = (
  isoDate: string,
  referenceDate: Date,
): string => {
  const date = new Date(isoDate);
  const time = `${padTwo(date.getUTCHours())}:${padTwo(date.getUTCMinutes())}`;
  const diff = calendarDayDiff(date, referenceDate);

  if (diff === 0) return `${DATE_LABELS.today} ${time}`;
  if (diff === 1) return `${DATE_LABELS.tomorrow} ${time}`;
  if (diff >= 2 && diff <= 6) {
    const dayIndex = date.getUTCDay();
    return `${DATE_LABELS.days[dayIndex]} ${time}`;
  }

  const dd = padTwo(date.getUTCDate());
  const mm = padTwo(date.getUTCMonth() + 1);
  const yyyy = date.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

export const formatCurrency = (value: number): string =>
  `${currencyFormatter.format(value)} €`;

export const formatPlayers = (value: number): string =>
  playersFormatter.format(value);
