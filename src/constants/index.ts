import type { Flag, Icon, Limit } from '@/data';

// --- Column headers (from maquette) ---

export const COLUMN_HEADERS = {
  startDate: 'Début',
  name: 'Nom',
  limit: 'Jeu',
  nbPlayers: 'Jrs.',
  buyIn: 'Buy-in',
  prizepool: 'Dotation',
} as const;

// --- Routes ---

export const ROUTES = {
  home: '/',
  readme: '/readme',
} as const;

// --- Tab labels ---

export const TAB_LABELS = {
  home: 'Home',
  readme: 'Readme',
} as const;

// --- Section labels ---

export const SECTION_LABELS = {
  topTournament: 'TOP TOURNOI',
  registered: 'IN',
  tournamentListCaption: 'Liste des tournois',
} as const;

// --- Icon labels ---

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

// --- Flag labels ---

export const FLAG_LABELS = {
  FR: 'France',
  ES: 'Espagne',
  PT: 'Portugal',
  DE: 'Allemagne',
} as const satisfies Record<Flag, string>;

// --- Limit labels ---

export const LIMIT_LABELS = {
  NLHE: "No-Limit Hold'em",
  PLO5: 'Pot-Limit Omaha 5',
  PLO8: 'Pot-Limit Omaha Hi-Lo',
} as const satisfies Record<Limit, string>;

// --- Date labels ---

export const DATE_LABELS = {
  today: 'Auj.',
  tomorrow: 'Dem.',
} as const;

// --- Registration labels ---

export const REGISTRATION_LABELS = {
  register: (name: string) => `S'inscrire au tournoi ${name}`,
  unregister: (name: string) => `Se désinscrire du tournoi ${name}`,
  registered: 'Inscrit',
} as const;

// --- Filter defaults ---

export const FILTER = {
  budgetMin: 1,
  budgetMax: 10_000,
  maxTournaments: 350,
  tripletSize: 3,
  maxResults: 200,
  minTimeBetweenMs: 60 * 60 * 1000, // 1 hour in ms
} as const;
