import type { Translations } from '../types';

export const en: Translations = {
  columnHeaders: {
    startDate: 'Start',
    name: 'Name',
    limit: 'Game',
    nbPlayers: 'Plrs.',
    buyIn: 'Buy-in',
    prizepool: 'Prize',
  },
  tabLabels: {
    home: 'Home',
    readme: 'Readme',
    profile: 'Profile',
  },
  sectionLabels: {
    topTournament: 'TOP TOURNAMENT',
    registered: 'IN',
    tournamentListCaption: 'Tournament list',
  },
  iconLabels: {
    f: 'Freeroll',
    ko: 'Knockout',
    m: 'Mystery',
    mko: 'Mystery Knockout',
    mst: 'Monster Stack',
    mt: 'Multi-Table',
    ree: 'Re-entry',
    wi: 'Win the Button',
  },
  flagLabels: {
    FR: 'France',
    ES: 'Spain',
    PT: 'Portugal',
    DE: 'Germany',
  },
  limitLabels: {
    NLHE: "No-Limit Hold'em",
    PLO5: 'Pot-Limit Omaha 5',
    PLO8: 'Pot-Limit Omaha Hi-Lo',
  },
  dateLabels: {
    today: 'Today',
    tomorrow: 'Tmrw.',
  },
  registrationLabels: {
    register: (name: string) => `Register for ${name}`,
    unregister: (name: string) => `Unregister from ${name}`,
    registered: 'Registered',
  },
  filterLabels: {
    title: 'Filter',
    budgetMinThumb: 'Minimum budget',
    budgetMaxThumb: 'Maximum budget',
    emptyState: 'Adjust budget then search',
    search: 'Search',
    reset: 'Reset',
    results: (count: number) =>
      `${count} triplet${count > 1 ? 's' : ''} found`,
    noResults: 'No triplets found',
    tripletTitle: (index: number) => `Triplet ${index + 1}`,
    totalBuyIn: 'Total buy-in',
    filterButton: 'Filter tournaments',
  },
  a11y: {
    skipToContent: 'Skip to content',
  },
  profileLabels: {
    title: 'Profile',
    username: 'Username',
    email: 'Email',
    memberSince: 'Member since',
    statistics: 'Statistics',
    tournamentsPlayed: 'Tournaments',
    totalWinnings: 'Winnings',
    registered: 'Registered',
    winRate: 'Win rate',
  },
};
