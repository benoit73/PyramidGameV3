import type { Card } from '../../models/Card';
import { createShuffledDeck } from './phase1';

const ROW_SIZES = [5, 4, 3, 2, 1];
const ROW_LIMITS = [3, 6, 9, 12, 3];

export const createPyramid = (deck: Card[]): Card[] => deck.slice(0, 15);

export const getRowIndexForReveal = (revealIndex: number): number => {
  let acc = 0;
  for (let row = 0; row < ROW_SIZES.length; row += 1) {
    acc += ROW_SIZES[row];
    if (revealIndex < acc) {
      return row;
    }
  }
  return ROW_SIZES.length - 1;
};

export const getRowLimitForIndex = (revealIndex: number): number => {
  const rowIndex = getRowIndexForReveal(revealIndex);
  return ROW_LIMITS[rowIndex];
};

export const createPyramidState = () => {
  const deck = createShuffledDeck();
  return {
    deck,
    pyramid: createPyramid(deck),
    revealedIndex: -1,
  };
};
