import { z } from 'zod';

export const limitSchema = z.enum(['NLHE', 'PLO5', 'PLO8']);

export const flagSchema = z.enum(['FR', 'ES', 'PT', 'DE']);

export const iconSchema = z.enum([
  'f',
  'ko',
  'm',
  'mko',
  'mst',
  'mt',
  'ree',
  'wi',
]);

export const tournamentSchema = z.object({
  tournamentId: z.number().int().positive(),
  name: z.string().min(1),
  limit: limitSchema,
  startDate: z.string().datetime(),
  buyIn: z.number().nonnegative(),
  prizepool: z.number().nonnegative(),
  nbPlayers: z.number().int().nonnegative(),
  flag: flagSchema,
  icons: z.array(iconSchema),
  highlighted: z.boolean().optional(),
});

export const tournamentsSchema = z.array(tournamentSchema);
