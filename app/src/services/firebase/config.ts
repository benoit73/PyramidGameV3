import type { FirebaseOptions } from 'firebase/app';

const getEnvOrThrow = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const firebaseOptions: FirebaseOptions = {
  apiKey: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_API_KEY'),
  authDomain: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN'),
  databaseURL: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_DATABASE_URL'),
  projectId: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_PROJECT_ID'),
  storageBucket: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'),
  appId: getEnvOrThrow('EXPO_PUBLIC_FIREBASE_APP_ID'),
};
