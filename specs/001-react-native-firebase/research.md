# Phase 0 Research

## Decision: Use Expo managed workflow for React Native
- **Rationale**: Simplifies setup, supports fast iteration, and works with Firebase JS SDK without native modules. Reduces build complexity for early MVP.
- **Alternatives considered**: React Native CLI (more native control but higher setup cost), Capacitor (web-first approach not ideal for native UX).

## Decision: Firebase Realtime Database as single source of truth
- **Rationale**: Native real-time listeners meet the 2-second sync requirement and support low-latency updates for room/game state across devices.
- **Alternatives considered**: Firestore (strong querying but higher latency and more complex cost model for high-frequency updates), custom WebSocket backend (higher maintenance).

## Decision: Enforce turn order and state changes via transactions
- **Rationale**: Firebase transactions allow atomic checks for turn ownership, phase transitions, and row limits, preventing out-of-turn actions.
- **Alternatives considered**: Client-side checks only (race conditions), serverless functions (added latency and operational overhead for MVP).

## Decision: Use server timestamps for ordering and session timeouts
- **Rationale**: Ensures consistent event ordering and enables TTL cleanup of inactive rooms without relying on device clocks.
- **Alternatives considered**: Client timestamps (clock drift), background jobs (not available on pure client stack).

## Decision: Implement player presence with onDisconnect
- **Rationale**: Realtime Database presence provides reliable detection of disconnects and supports rejoin flows without auth.
- **Alternatives considered**: Manual heartbeats only (more complex and less reliable), Firestore presence (not native).

## Decision: Testing with Firebase Emulator Suite
- **Rationale**: Enables deterministic integration tests for multiplayer flows and state transitions while adhering to test-first development.
- **Alternatives considered**: Mocking database calls (misses concurrency/transaction behavior), live Firebase project (slower and non-deterministic).
