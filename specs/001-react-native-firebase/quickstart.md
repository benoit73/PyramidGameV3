# Quickstart

## Prerequisites
- Node.js 20+
- Expo CLI
- Firebase project with Realtime Database enabled

## Setup
1. Create a Firebase project and enable Realtime Database in test mode for local development.
2. Add Firebase config values to the app environment (e.g., `.env`) and load them in the React Native app.
	 - Required keys: `EXPO_PUBLIC_FIREBASE_API_KEY`, `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`,
		 `EXPO_PUBLIC_FIREBASE_DATABASE_URL`, `EXPO_PUBLIC_FIREBASE_PROJECT_ID`,
		 `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`, `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`,
		 `EXPO_PUBLIC_FIREBASE_APP_ID`
3. (Optional) Install and run Firebase Emulator Suite for integration tests.

## Run (development)
- Install dependencies.
- Start the Expo dev server.
- Run on iOS simulator or Android emulator.

## Testing
- Unit tests: run Jest.
- Integration tests: run against Firebase Emulator Suite.

## Emulator Notes
- Default Realtime Database emulator port: 9000
- Configure host/port in tests via firebaseTestUtils helper

## Notes
- Room codes are generated client-side and verified for uniqueness in Realtime Database.
- Real-time updates are delivered via Firebase listeners on room and game state paths.
