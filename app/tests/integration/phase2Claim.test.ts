import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom } from '../../src/services/firebase/rooms';
import { getRealtimeDb } from '../../src/services/firebase/client';
import { ref, update } from 'firebase/database';
import { claimCard, revealNextCard } from '../../src/services/firebase/phase2';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('phase2 claim flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('applies drink count to recipient', async () => {
    const room = await createRoom({ displayName: 'Host' });
    const db = getRealtimeDb();
    await update(ref(db, `rooms/${room.code}`), {
      status: 'phase2',
    });
    const revealed = await revealNextCard({ code: room.code });
    const updated = await claimCard({
      code: room.code,
      playerId: room.hostPlayerId,
      recipients: [room.hostPlayerId],
      drinkCount: 1,
    });
    expect(updated.players[room.hostPlayerId].drinkCount).toBe(1);
    expect(revealed.gameState?.phase2.revealedIndex).toBeGreaterThanOrEqual(0);
  });
});
