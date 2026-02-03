import { ref, runTransaction, serverTimestamp, get } from 'firebase/database';
import { getRealtimeDb } from './client';
import type { Room } from '../../models/Room';
import type { Card } from '../../models/Card';
import { createPyramidState, getRowLimitForIndex } from '../game/phase2';
import { createShuffledDeck } from '../game/phase1';

export interface RevealInput {
  code: string;
}

export interface ClaimInput {
  code: string;
  playerId: string;
  recipients: string[];
  drinkCount: number;
}

/** Reveals the next pyramid card and advances the reveal index. */
export const revealNextCard = async ({ code }: RevealInput): Promise<Room> => {
  const db = getRealtimeDb();
  const roomRef = ref(db, `rooms/${code.trim().toUpperCase()}`);

  const result = await runTransaction(roomRef, (current: Room | null) => {
    if (!current || current.status !== 'phase2') {
      return;
    }

    const gameState = current.gameState ?? {
      deck: createShuffledDeck(),
      phase1: { questionIndex: 0, turnIndex: 0 },
      phase2: { pyramid: [], revealedIndex: -1, rowLimit: 0 },
    };

    const pyramidState = gameState.phase2.pyramid?.length
      ? gameState.phase2
      : { ...createPyramidState(), rowLimit: 0 };

    const nextIndex = pyramidState.revealedIndex + 1;
    if (nextIndex >= pyramidState.pyramid.length) {
      return;
    }

    const rowLimit = getRowLimitForIndex(nextIndex);

    return {
      ...current,
      gameState: {
        ...gameState,
        phase2: {
          pyramid: pyramidState.pyramid,
          revealedIndex: nextIndex,
          rowLimit,
        },
      },
      updatedAt: serverTimestamp(),
      lastActivityAt: serverTimestamp(),
    } satisfies Room;
  });

  if (!result.committed) {
    throw new Error('Unable to reveal card');
  }

  const snapshot = await get(roomRef);
  return snapshot.val() as Room;
};

/** Applies a claim distribution to recipients, enforcing row limits. */
export const claimCard = async ({ code, playerId, recipients, drinkCount }: ClaimInput): Promise<Room> => {
  const db = getRealtimeDb();
  const roomRef = ref(db, `rooms/${code.trim().toUpperCase()}`);

  const result = await runTransaction(roomRef, (current: Room | null) => {
    if (!current || current.status !== 'phase2') {
      return;
    }

    const gameState = current.gameState;
    if (!gameState) {
      return;
    }

    const revealIndex = gameState.phase2.revealedIndex;
    if (revealIndex < 0) {
      return;
    }

    const rowLimit = getRowLimitForIndex(revealIndex);
    if (drinkCount > rowLimit) {
      return;
    }

    const players = { ...current.players };
    recipients.forEach((recipientId) => {
      const player = players[recipientId];
      if (player) {
        players[recipientId] = {
          ...player,
          drinkCount: (player.drinkCount ?? 0) + drinkCount,
        };
      }
    });

    return {
      ...current,
      players,
      updatedAt: serverTimestamp(),
      lastActivityAt: serverTimestamp(),
    } satisfies Room;
  });

  if (!result.committed) {
    throw new Error('Unable to claim card');
  }

  const snapshot = await get(roomRef);
  return snapshot.val() as Room;
};
