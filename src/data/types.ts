import type { z } from 'zod';

import type {
  flagSchema,
  iconSchema,
  limitSchema,
  tournamentSchema,
} from './schemas';

export type Limit = z.infer<typeof limitSchema>;
export type Flag = z.infer<typeof flagSchema>;
export type Icon = z.infer<typeof iconSchema>;
export type Tournament = z.infer<typeof tournamentSchema>;
