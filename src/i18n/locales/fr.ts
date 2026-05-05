import type { Translations } from '../types';

export const fr: Translations = {
  columnHeaders: {
    startDate: 'Début',
    name: 'Nom',
    limit: 'Jeu',
    nbPlayers: 'Jrs.',
    buyIn: 'Buy-in',
    prizepool: 'Dotation',
  },
  tabLabels: {
    home: 'Home',
    readme: 'Readme',
    profile: 'Profil',
  },
  sectionLabels: {
    topTournament: 'TOP TOURNOI',
    registered: 'IN',
    tournamentListCaption: 'Liste des tournois',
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
    ES: 'Espagne',
    PT: 'Portugal',
    DE: 'Allemagne',
  },
  limitLabels: {
    NLHE: "No-Limit Hold'em",
    PLO5: 'Pot-Limit Omaha 5',
    PLO8: 'Pot-Limit Omaha Hi-Lo',
  },
  dateLabels: {
    today: 'Auj.',
    tomorrow: 'Dem.',
  },
  registrationLabels: {
    register: (name: string) => `S'inscrire au tournoi ${name}`,
    unregister: (name: string) => `Se désinscrire du tournoi ${name}`,
    registered: 'Inscrit',
  },
  filterLabels: {
    title: 'Filtrer',
    budgetMinThumb: 'Budget minimum',
    budgetMaxThumb: 'Budget maximum',
    emptyState: 'Ajustez le budget puis recherchez',
    search: 'Rechercher',
    reset: 'Réinitialiser',
    results: (count: number) =>
      `${count} triplet${count > 1 ? 's' : ''} trouvé${count > 1 ? 's' : ''}`,
    noResults: 'Aucun triplet trouvé',
    tripletTitle: (index: number) => `Triplet ${index + 1}`,
    totalBuyIn: 'Total buy-in',
    filterButton: 'Filtrer les tournois',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
  },
  profileLabels: {
    title: 'Profil',
    username: "Nom d'utilisateur",
    email: 'Email',
    memberSince: 'Membre depuis',
    statistics: 'Statistiques',
    tournamentsPlayed: 'Tournois',
    totalWinnings: 'Gains',
    registered: 'Inscrits',
    winRate: 'Taux de victoire',
  },
};
