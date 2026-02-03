import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom } from '../../src/services/firebase/rooms';
import { submitChallenge } from '../../src/services/firebase/challenge';
import { getRealtimeDb } from '../../src/services/firebase/client';
import { ref, update } from 'firebase/database';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('challenge flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('applies double drinks to the loser', async () => {
    const room = await createRoom({ displayName: 'Host' });
    const db = getRealtimeDb();
    await update(ref(db, `rooms/${room.code}`), {
      status: 'phase2',
    });

    const updated = await submitChallenge({
      code: room.code,
      distributorId: room.hostPlayerId,
      challengerId: room.hostPlayerId,
      action: 'admit',
      drinkCount: 1,
    });

    expect(updated.players[room.hostPlayerId].drinkCount).toBe(2);
  });
});
