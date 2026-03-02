// All UI strings are co-located here as a lightweight alternative to i18n.
// A real app would use a proper i18n library (react-intl, next-intl, etc.)
// but for a single-locale PoC this keeps things simple without the overhead.
// Migrating to i18n is straightforward: strings are already centralized here.

import type { Flag, Icon, Limit } from '@/data';

export const COLUMN_HEADERS = {
  startDate: 'Début',
  name: 'Nom',
  limit: 'Jeu',
  nbPlayers: 'Jrs.',
  buyIn: 'Buy-in',
  prizepool: 'Dotation',
} as const;

export const ROUTES = {
  home: '/',
  readme: '/readme',
} as const;

export const TAB_LABELS = {
  home: 'Home',
  readme: 'Readme',
} as const;

export const SECTION_LABELS = {
  topTournament: 'TOP TOURNOI',
  registered: 'IN',
  tournamentListCaption: 'Liste des tournois',
} as const;

export const ICON_LABELS = {
  f: 'Freeroll',
  ko: 'Knockout',
  m: 'Mystery',
  mko: 'Mystery Knockout',
  mst: 'Monster Stack',
  mt: 'Multi-Table',
  ree: 'Re-entry',
  wi: 'Win the Button',
} as const satisfies Record<Icon, string>;

export const FLAG_LABELS = {
  FR: 'France',
  ES: 'Espagne',
  PT: 'Portugal',
  DE: 'Allemagne',
} as const satisfies Record<Flag, string>;

export const LIMIT_LABELS = {
  NLHE: "No-Limit Hold'em",
  PLO5: 'Pot-Limit Omaha 5',
  PLO8: 'Pot-Limit Omaha Hi-Lo',
} as const satisfies Record<Limit, string>;

export const DATE_LABELS = {
  today: 'Auj.',
  tomorrow: 'Dem.',
} as const;

export const REGISTRATION_LABELS = {
  register: (name: string) => `S'inscrire au tournoi ${name}`,
  unregister: (name: string) => `Se désinscrire du tournoi ${name}`,
  registered: 'Inscrit',
} as const;

export const MAIN_CONTENT_ID = 'main-content';

export const FILTER = {
  maxTournaments: 350,
  tripletSize: 3,
  maxResults: 200,
  minTimeBetweenMs: 60 * 60 * 1000,
} as const;

export const FILTER_LABELS = {
  title: 'Filtrer',
  budgetMinThumb: 'Budget minimum',
  budgetMaxThumb: 'Budget maximum',
  emptyState: 'Ajustez le budget puis recherchez',
  search: 'Rechercher',
  reset: 'Réinitialiser',
  results: (count: number) =>
    `${count} triplet${count > 1 ? 's' : ''} trouvé${count > 1 ? 's' : ''}`,
  noResults: 'Aucun triplet trouvé',
  limitReached: (limit: number) => `${limit} premiers résultats affichés`,
  tripletTitle: (index: number) => `Triplet ${index + 1}`,
  totalBuyIn: 'Total buy-in',
  filterButton: 'Filtrer les tournois',
} as const;
