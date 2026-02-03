import type { Player } from '../../models/Player';

export interface GameSummary {
  totals: Array<{ playerId: string; displayName: string; drinkCount: number }>;
  topDrinker?: { playerId: string; displayName: string; drinkCount: number };
  largestChallenge: number;
}

export const calculateSummary = (players: Record<string, Player>): GameSummary => {
  const totals = Object.values(players).map((player) => ({
    playerId: player.id,
    displayName: player.displayName,
    drinkCount: player.drinkCount ?? 0,
  }));

  const topDrinker = totals.reduce<GameSummary['topDrinker']>((top, current) => {
    if (!top || current.drinkCount > top.drinkCount) {
      return current;
    }
    return top;
  }, undefined);

  return {
    totals,
    topDrinker,
    largestChallenge: 0,
  };
};
