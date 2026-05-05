import type { Flag, Icon, Limit } from '@/data';

export type Locale = 'fr' | 'en';

export type Translations = {
  columnHeaders: {
    startDate: string;
    name: string;
    limit: string;
    nbPlayers: string;
    buyIn: string;
    prizepool: string;
  };
  tabLabels: {
    home: string;
    readme: string;
    profile: string;
  };
  sectionLabels: {
    topTournament: string;
    registered: string;
    tournamentListCaption: string;
  };
  iconLabels: Record<Icon, string>;
  flagLabels: Record<Flag, string>;
  limitLabels: Record<Limit, string>;
  dateLabels: {
    today: string;
    tomorrow: string;
  };
  registrationLabels: {
    register: (name: string) => string;
    unregister: (name: string) => string;
    registered: string;
  };
  filterLabels: {
    title: string;
    budgetMinThumb: string;
    budgetMaxThumb: string;
    emptyState: string;
    search: string;
    reset: string;
    results: (count: number) => string;
    noResults: string;
    tripletTitle: (index: number) => string;
    totalBuyIn: string;
    filterButton: string;
  };
  a11y: {
    skipToContent: string;
  };
  profileLabels: {
    title: string;
    username: string;
    email: string;
    memberSince: string;
    statistics: string;
    tournamentsPlayed: string;
    totalWinnings: string;
    registered: string;
    winRate: string;
  };
};
