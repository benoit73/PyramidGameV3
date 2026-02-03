import type { Card } from './Card';

export interface Phase1State {
  questionIndex: number;
  turnIndex: number;
}

export interface Phase2State {
  pyramid: Card[];
  revealedIndex: number;
  rowLimit: number;
}

export interface GameState {
  deck: Card[];
  phase1: Phase1State;
  phase2: Phase2State;
}
