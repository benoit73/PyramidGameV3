import { ref, runTransaction, serverTimestamp, get } from 'firebase/database';
import { getRealtimeDb } from './client';
import type { Room } from '../../models/Room';
import { resolveChallenge } from '../game/challenge';

export interface ChallengeInput {
  code: string;
  distributorId: string;
  challengerId: string;
  action: 'prove' | 'admit';
  revealedMatches?: boolean;
  drinkCount: number;
}

/** Resolves a challenge outcome and applies double drinks to the loser. */
export const submitChallenge = async ({
  code,
  distributorId,
  challengerId,
  action,
  revealedMatches = false,
  drinkCount,
}: ChallengeInput): Promise<Room> => {
  const db = getRealtimeDb();
  const roomRef = ref(db, `rooms/${code.trim().toUpperCase()}`);

  const result = await runTransaction(roomRef, (current: Room | null) => {
    if (!current || current.status !== 'phase2') {
      return;
    }

    const players = { ...current.players };
    const distributor = players[distributorId];
    const challenger = players[challengerId];
    if (!distributor || !challenger) {
      return;
    }

    let loserId = distributorId;
    if (action === 'prove') {
      const outcome = resolveChallenge({ revealedMatches });
      loserId = outcome === 'challenger_wins' ? challengerId : distributorId;
    }

    players[loserId] = {
      ...players[loserId],
      drinkCount: (players[loserId].drinkCount ?? 0) + drinkCount * 2,
    };

    return {
      ...current,
      players,
      updatedAt: serverTimestamp(),
      lastActivityAt: serverTimestamp(),
    } satisfies Room;
  });

  if (!result.committed) {
    throw new Error('Unable to resolve challenge');
  }

  const snapshot = await get(roomRef);
  return snapshot.val() as Room;
};
