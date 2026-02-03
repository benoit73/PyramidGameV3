import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Database, connectDatabaseEmulator, getDatabase } from 'firebase/database';
import { firebaseOptions } from './config';

let appInstance: FirebaseApp | null = null;
let dbInstance: Database | null = null;

/** Returns a singleton Firebase app instance for the client. */
export const getFirebaseApp = (): FirebaseApp => {
  if (appInstance) {
    return appInstance;
  }
  if (!getApps().length) {
    appInstance = initializeApp(firebaseOptions);
    return appInstance;
  }
  appInstance = getApps()[0];
  return appInstance;
};

/** Returns a singleton Realtime Database instance for the app. */
export const getRealtimeDb = (): Database => {
  if (!dbInstance) {
    dbInstance = getDatabase(getFirebaseApp());
  }
  return dbInstance;
};

/** Connects the database instance to the local emulator (tests only). */
export const connectRealtimeDbEmulator = (host = 'localhost', port = 9000) => {
  const db = getRealtimeDb();
  connectDatabaseEmulator(db, host, port);
  return db;
};
