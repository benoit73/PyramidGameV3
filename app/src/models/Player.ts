import type { Card } from './Card';

export interface Player {
  id: string;
  displayName: string;
  joinedAt: number | object;
  isConnected: boolean;
  turnOrder: number;
  drinkCount: number;
  hand: Card[];
  revealedCards: Card[];
}
