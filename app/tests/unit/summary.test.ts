import { calculateSummary } from '../../src/services/game/summary';

describe('summary calculations', () => {
  it('computes totals and top drinker', () => {
    const summary = calculateSummary({
      a: { id: 'a', displayName: 'A', drinkCount: 2 } as any,
      b: { id: 'b', displayName: 'B', drinkCount: 5 } as any,
    });

    expect(summary.totals.length).toBe(2);
    expect(summary.topDrinker?.playerId).toBe('b');
    expect(summary.topDrinker?.drinkCount).toBe(5);
  });
});
