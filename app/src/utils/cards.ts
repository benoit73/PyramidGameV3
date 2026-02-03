import type { Card, CardRank, CardSuit } from '../models/Card';

export const CARD_SUITS: CardSuit[] = ['spades', 'hearts', 'diamonds', 'clubs'];
export const CARD_RANKS: CardRank[] = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'A',
];

export const createDeck = (): Card[] => {
  const deck: Card[] = [];
  CARD_SUITS.forEach((suit) => {
    CARD_RANKS.forEach((rank) => {
      deck.push({ id: `${rank}-${suit}`, rank, suit });
    });
  });
  return deck;
};

export const shuffleDeck = (deck: Card[]): Card[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
