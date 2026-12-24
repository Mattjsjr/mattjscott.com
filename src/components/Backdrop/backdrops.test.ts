import { describe, expect, it } from 'vitest';
import { backdrops } from './backdrops';

describe('backdrops', () => {
  it('keeps every ledge inside its drawing', () => {
    for (const { width, height, ledges } of Object.values(backdrops)) {
      for (const ledge of ledges) {
        expect(ledge.x).toBeGreaterThanOrEqual(0);
        expect(ledge.x + ledge.width).toBeLessThanOrEqual(width);
        expect(ledge.y).toBeGreaterThanOrEqual(0);
        expect(ledge.y).toBeLessThanOrEqual(height);
      }
    }
  });
});
