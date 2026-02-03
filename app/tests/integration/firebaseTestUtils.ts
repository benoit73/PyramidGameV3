import { connectRealtimeDbEmulator } from '../../src/services/firebase/client';

export const connectTestEmulator = (host = 'localhost', port = 9000) =>
  connectRealtimeDbEmulator(host, port);
