import { tournamentsSchema } from './schemas';
import rawTournaments from './tournaments.json';

const result = tournamentsSchema.safeParse(rawTournaments);

if (!result.success) {
  console.error('Tournament data validation failed:', result.error.issues);
  throw new Error('Invalid tournament data. See console for details.');
}

export const tournaments = result.data;

export type { Flag, Icon, Limit, Tournament } from './types';
