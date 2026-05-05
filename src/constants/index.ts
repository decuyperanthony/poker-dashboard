export const ROUTES = {
  home: '/',
  readme: '/readme',
  profile: '/profile',
} as const;

export const TAB_LABELS = {
  home: 'Home',
  readme: 'Readme',
  profile: 'Profile',
} as const;

export const MAIN_CONTENT_ID = 'main-content';

export const FILTER = {
  maxTournaments: 350,
  tripletSize: 3,
  minTimeBetweenMs: 60 * 60 * 1000,
} as const;
