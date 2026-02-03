import type { Card } from '../../models/Card';
import { createDeck, shuffleDeck } from '../../utils/cards';

export const PHASE1_QUESTIONS = [
  'Red or Black?',
  'Higher or Lower?',
  'Inside or Outside?',
  'Suit?',
  'Exact Card?',
] as const;

export const getPhase1Question = (index: number) => PHASE1_QUESTIONS[index] ?? null;

export const nextQuestionIndex = (index: number) => (index + 1) % PHASE1_QUESTIONS.length;

export const createShuffledDeck = (): Card[] => shuffleDeck(createDeck());

export const dealCard = (deck: Card[]): { card: Card; remaining: Card[] } => {
  const [card, ...rest] = deck;
  if (!card) {
    throw new Error('Deck is empty');
  }
  return { card, remaining: rest };
};
