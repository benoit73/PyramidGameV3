import { ref, runTransaction, serverTimestamp, get } from 'firebase/database';
import { getRealtimeDb } from './client';
import { generateRoomCode } from '../game/roomCode';
import type { Room } from '../../models/Room';
import type { Player } from '../../models/Player';

const createPlayerId = () => `player-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export interface CreateRoomInput {
  displayName: string;
}

export interface JoinRoomInput {
  code: string;
  displayName: string;
}

/** Creates a room with a unique code and host player. */
export const createRoom = async ({ displayName }: CreateRoomInput): Promise<Room> => {
  const db = getRealtimeDb();
  let attempt = 0;

  while (attempt < 5) {
    attempt += 1;
    const code = generateRoomCode();
    const roomRef = ref(db, `rooms/${code}`);
    const hostPlayerId = createPlayerId();
    const player: Player = {
      id: hostPlayerId,
      displayName,
      joinedAt: Date.now(),
      isConnected: true,
      turnOrder: 0,
      drinkCount: 0,
      hand: [],
      revealedCards: [],
    };

    const result = await runTransaction(roomRef, (current) => {
      if (current) {
        return;
      }
      return {
        code,
        hostPlayerId,
        status: 'waiting',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastActivityAt: serverTimestamp(),
        currentTurnPlayerId: hostPlayerId,
        players: {
          [hostPlayerId]: player,
        },
        gameState: null,
      } satisfies Room;
    });

    if (result.committed) {
      const snapshot = await get(roomRef);
      return snapshot.val() as Room;
    }
  }

  throw new Error('Unable to create room after multiple attempts');
};

/** Joins an existing room if it is still in the waiting phase. */
export const joinRoom = async ({ code, displayName }: JoinRoomInput): Promise<Room> => {
  const db = getRealtimeDb();
  const normalizedCode = code.trim().toUpperCase();
  const roomRef = ref(db, `rooms/${normalizedCode}`);
  let abortReason = 'Unable to join room';

  const result = await runTransaction(roomRef, (current: Room | null) => {
    if (!current) {
      abortReason = 'Room not found';
      return;
    }
    if (current.status !== 'waiting') {
      abortReason = 'Game in progress - cannot join now';
      return;
    }
    const players = current.players ?? {};
    const nameExists = Object.values(players).some(
      (player) => player.displayName.toLowerCase() === displayName.trim().toLowerCase(),
    );
    if (nameExists) {
      abortReason = 'Name already taken';
      return;
    }

    const playerId = createPlayerId();
    const turnOrder = Object.keys(players).length;
    const player: Player = {
      id: playerId,
      displayName: displayName.trim(),
      joinedAt: serverTimestamp(),
      isConnected: true,
      turnOrder,
      drinkCount: 0,
      hand: [],
      revealedCards: [],
    };

    return {
      ...current,
      players: {
        ...players,
        [playerId]: player,
      },
      updatedAt: serverTimestamp(),
      lastActivityAt: serverTimestamp(),
    } satisfies Room;
  });

  if (!result.committed) {
    throw new Error(abortReason);
  }

  const snapshot = await get(roomRef);
  return snapshot.val() as Room;
};
