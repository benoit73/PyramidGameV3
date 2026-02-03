import { connectTestEmulator } from './firebaseTestUtils';
import { createRoom } from '../../src/services/firebase/rooms';

const TEST_HOST = 'localhost';
const TEST_PORT = 9000;

describe('create room flow', () => {
  beforeAll(() => {
    connectTestEmulator(TEST_HOST, TEST_PORT);
  });

  it('creates a room and returns a room code', async () => {
    const result = await createRoom({ displayName: 'Host' });
    expect(result.code).toBeTruthy();
    expect(result.status).toBe('waiting');
    expect(result.hostPlayerId).toBe(result.players[result.hostPlayerId].id);
  });
});
