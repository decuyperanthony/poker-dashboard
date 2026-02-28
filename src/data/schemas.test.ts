import { describe, expect, it } from 'vitest';

import { tournamentsSchema } from './schemas';
import rawTournaments from './tournaments.json';

describe('tournamentsSchema', () => {
  it('parses the full tournament dataset without errors', () => {
    const result = tournamentsSchema.safeParse(rawTournaments);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toHaveLength(2603);
    }
  });
});
