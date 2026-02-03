import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom } from '../../src/services/firebase/rooms';
import { submitPhase1Answer } from '../../src/services/firebase/phase1';
import { getRealtimeDb } from '../../src/services/firebase/client';
import { ref, update } from 'firebase/database';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('phase1 turn flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('adds a card to the active player hand', async () => {
    const room = await createRoom({ displayName: 'Host' });
    const db = getRealtimeDb();
    await update(ref(db, `rooms/${room.code}`), {
      status: 'phase1',
      currentTurnPlayerId: room.hostPlayerId,
    });

    const updated = await submitPhase1Answer({ code: room.code, playerId: room.hostPlayerId, answer: 'any' });
    const player = updated.players[room.hostPlayerId];
    expect(player.hand.length).toBe(1);
  });
});
