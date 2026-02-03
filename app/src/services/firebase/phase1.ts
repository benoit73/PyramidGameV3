import { ref, runTransaction, serverTimestamp, get } from 'firebase/database';
import { getRealtimeDb } from './client';
import type { Room } from '../../models/Room';
import type { Card } from '../../models/Card';
import { createShuffledDeck, dealCard, nextQuestionIndex } from '../game/phase1';

export interface SubmitAnswerInput {
  code: string;
  playerId: string;
  answer: string;
}

const getTurnOrder = (players: Record<string, { turnOrder: number }>) =>
  Object.values(players).sort((a, b) => a.turnOrder - b.turnOrder);

const getNextPlayerId = (players: Record<string, { id: string; turnOrder: number }>, currentId: string) => {
  const ordered = getTurnOrder(players);
  const currentIndex = ordered.findIndex((player) => player.id === currentId);
  const nextIndex = (currentIndex + 1) % ordered.length;
  return ordered[nextIndex]?.id ?? currentId;
};

/** Submits a Phase 1 answer and deals a card to the active player. */
export const submitPhase1Answer = async ({ code, playerId }: SubmitAnswerInput): Promise<Room> => {
  const db = getRealtimeDb();
  const roomRef = ref(db, `rooms/${code.trim().toUpperCase()}`);

  const result = await runTransaction(roomRef, (current: Room | null) => {
    if (!current) {
      return;
    }
    if (current.status !== 'phase1') {
      return;
    }
    if (current.currentTurnPlayerId !== playerId) {
      return;
    }

    const players = current.players ?? {};
    const gameState = current.gameState ?? {
      deck: createShuffledDeck(),
      phase1: { questionIndex: 0, turnIndex: 0 },
      phase2: { pyramid: [], revealedIndex: 0, rowLimit: 0 },
    };

    const { card, remaining } = dealCard(gameState.deck as Card[]);
    const player = players[playerId];
    if (!player) {
      return;
    }

    const updatedPlayer = {
      ...player,
      hand: [...(player.hand ?? []), card],
    };

    const nextPlayerId = getNextPlayerId(players as Record<string, { id: string; turnOrder: number }>, playerId);

    return {
      ...current,
      players: {
        ...players,
        [playerId]: updatedPlayer,
      },
      gameState: {
        ...gameState,
        deck: remaining,
        phase1: {
          questionIndex: nextQuestionIndex(gameState.phase1.questionIndex),
          turnIndex: gameState.phase1.turnIndex + 1,
        },
      },
      currentTurnPlayerId: nextPlayerId,
      updatedAt: serverTimestamp(),
      lastActivityAt: serverTimestamp(),
    } satisfies Room;
  });

  if (!result.committed) {
    throw new Error('Unable to submit answer');
  }

  const snapshot = await get(roomRef);
  return snapshot.val() as Room;
};
