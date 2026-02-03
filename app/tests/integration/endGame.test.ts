import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom } from '../../src/services/firebase/rooms';
import { getRealtimeDb } from '../../src/services/firebase/client';
import { ref, update } from 'firebase/database';
import { calculateSummary } from '../../src/services/game/summary';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('end game flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('builds summary when game ends', async () => {
    const room = await createRoom({ displayName: 'Host' });
    const db = getRealtimeDb();
    await update(ref(db, `rooms/${room.code}/players/${room.hostPlayerId}`), {
      drinkCount: 3,
    });

    const summary = calculateSummary({
      [room.hostPlayerId]: {
        ...room.players[room.hostPlayerId],
        drinkCount: 3,
      },
    });

    expect(summary.totals[0].drinkCount).toBe(3);
  });
});
