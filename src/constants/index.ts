export const ROUTES = {
  home: '/',
  readme: '/readme',
} as const;

export const TAB_LABELS = {
  home: 'Home',
  readme: 'Readme',
} as const;

export const MAIN_CONTENT_ID = 'main-content';

export const FILTER = {
  maxTournaments: 350,
  tripletSize: 3,
  minTimeBetweenMs: 60 * 60 * 1000,
} as const;
