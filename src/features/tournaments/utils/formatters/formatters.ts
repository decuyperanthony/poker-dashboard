type DateLabels = {
  today: string;
  tomorrow: string;
};

const MS_PER_DAY = 86_400_000;

const numberFormatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
});

const weekdayFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'short',
  timeZone: 'UTC',
});

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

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

/**
 * Formats a tournament date relative to a reference date.
 * - Same day → "Auj. HH:mm"
 * - Next day → "Dem. HH:mm"
 * - 2–6 days → "Jeu. HH:mm" (abbreviated weekday)
 * - 7+ days → "dd/MM/yyyy"
 *
 * @param isoDate - The tournament start date as an ISO 8601 string.
 * @param referenceDate - The reference date to compute the relative label.
 *
 * @example
 * formatTournamentDate('2023-09-18T14:00:00Z', new Date('2023-09-18')) // "Auj. 14:00"
 * formatTournamentDate('2023-09-19T09:30:00Z', new Date('2023-09-18')) // "Dem. 09:30"
 */
export const formatTournamentDate = (
  isoDate: string,
  referenceDate: Date,
  dateLabels: DateLabels,
): string => {
  const date = new Date(isoDate);
  const time = `${padTwo(date.getUTCHours())}:${padTwo(date.getUTCMinutes())}`;
  const diff = calendarDayDiff(date, referenceDate);

  if (diff === 0) return `${dateLabels.today} ${time}`;
  if (diff === 1) return `${dateLabels.tomorrow} ${time}`;
  if (diff >= 2 && diff <= 6) {
    return `${capitalize(weekdayFormatter.format(date))} ${time}`;
  }

  const dd = padTwo(date.getUTCDate());
  const mm = padTwo(date.getUTCMonth() + 1);
  const yyyy = date.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

export const formatCurrency = (value: number): string =>
  `${numberFormatter.format(value)} €`;

export const formatPlayers = (value: number): string =>
  numberFormatter.format(value);
