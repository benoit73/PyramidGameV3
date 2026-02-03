import { onValue, ref } from 'firebase/database';
import { getRealtimeDb } from './client';
import type { Room } from '../../models/Room';

/** Subscribes to room updates and returns an unsubscribe function. */
export const onRoomValue = (code: string, callback: (room: Room | null) => void) => {
  const db = getRealtimeDb();
  const roomRef = ref(db, `rooms/${code.trim().toUpperCase()}`);
  const unsubscribe = onValue(roomRef, (snapshot) => {
    callback(snapshot.val());
  });
  return unsubscribe;
};
