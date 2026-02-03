import type { GameState } from './GameState';
import type { Player } from './Player';

export type RoomStatus = 'waiting' | 'phase1' | 'phase2' | 'ended';

export interface Room {
  code: string;
  hostPlayerId: string;
  status: RoomStatus;
  createdAt: number | object;
  updatedAt: number | object;
  lastActivityAt: number | object;
  currentTurnPlayerId: string | null;
  players: Record<string, Player>;
  gameState: GameState | null;
}
