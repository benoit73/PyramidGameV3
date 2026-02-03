import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom, joinRoom } from '../../src/services/firebase/rooms';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('join room flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('joins an existing room before phase1', async () => {
    const room = await createRoom({ displayName: 'Host' });
    const updated = await joinRoom({ code: room.code, displayName: 'Player2' });
    expect(Object.keys(updated.players).length).toBe(2);
  });
});
