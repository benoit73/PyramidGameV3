import { getRowLimitForIndex, getRowIndexForReveal } from '../../src/services/game/phase2';

describe('phase2 rules', () => {
  it('maps reveal index to row', () => {
    expect(getRowIndexForReveal(0)).toBe(0);
    expect(getRowIndexForReveal(4)).toBe(0);
    expect(getRowIndexForReveal(5)).toBe(1);
    expect(getRowIndexForReveal(8)).toBe(1);
    expect(getRowIndexForReveal(9)).toBe(2);
    expect(getRowIndexForReveal(11)).toBe(2);
    expect(getRowIndexForReveal(12)).toBe(3);
    expect(getRowIndexForReveal(13)).toBe(3);
    expect(getRowIndexForReveal(14)).toBe(4);
  });

  it('returns row limits per index', () => {
    expect(getRowLimitForIndex(0)).toBe(3);
    expect(getRowLimitForIndex(6)).toBe(6);
    expect(getRowLimitForIndex(10)).toBe(9);
    expect(getRowLimitForIndex(12)).toBe(12);
    expect(getRowLimitForIndex(14)).toBe(3);
  });
});
