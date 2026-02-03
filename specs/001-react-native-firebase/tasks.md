# Tasks: Multiplayer Pyramid Game (React Native + Firebase Realtime)

**Input**: Design documents from `/specs/001-react-native-firebase/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Included per constitution (TDD required).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create Expo app scaffold in app/ (app/package.json, app/app.json, app/tsconfig.json)
- [X] T002 [P] Add base folder structure per plan in app/src/ (app/src/components/, app/src/models/, app/src/navigation/, app/src/screens/, app/src/services/, app/src/state/, app/src/utils/)
- [X] T003 [P] Configure linting/formatting for TypeScript in app/.eslintrc and app/.prettierrc
- [X] T004 Configure Jest + RN Testing Library in app/jest.config.js and app/tests/setup.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [X] T005 Implement Firebase config loader in app/src/services/firebase/config.ts
- [X] T006 [P] Add Firebase Realtime Database client wrapper in app/src/services/firebase/client.ts
- [X] T007 [P] Define shared data models in app/src/models/Room.ts, app/src/models/Player.ts, app/src/models/Card.ts, app/src/models/GameState.ts
- [X] T008 [P] Add game constants and helpers (deck, suits, ranks) in app/src/utils/cards.ts
- [X] T009 Create room state store and selectors in app/src/state/roomStore.ts
- [X] T010 Implement navigation shell in app/src/navigation/RootNavigator.tsx
- [X] T011 Add error/reporting utility in app/src/utils/errors.ts
- [X] T012 Configure Firebase Emulator test utilities in app/tests/integration/firebaseTestUtils.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create Game Room (Priority: P1) 🎯 MVP

**Goal**: Player can create a room and see a unique code with a waiting lobby.

**Independent Test**: Create a room, verify code generation + host set, and verify room state is persisted and readable.

### Tests for User Story 1 (TDD)

- [X] T013 [P] [US1] Unit test for room code generation in app/tests/unit/roomCode.test.ts
- [X] T014 [P] [US1] Integration test for create-room flow in app/tests/integration/createRoom.test.ts

### Implementation for User Story 1

- [X] T015 [US1] Implement room code generator in app/src/services/game/roomCode.ts
- [X] T016 [US1] Implement create-room Firebase transaction in app/src/services/firebase/rooms.ts
- [X] T017 [P] [US1] Build Create Room UI in app/src/screens/CreateRoomScreen.tsx
- [X] T018 [US1] Add lobby screen (host view) in app/src/screens/LobbyScreen.tsx
- [X] T019 [US1] Wire create-room flow to store/navigation in app/src/state/roomStore.ts and app/src/navigation/RootNavigator.tsx

**Checkpoint**: User Story 1 fully functional and testable independently

---

## Phase 4: User Story 2 - Join Game Room (Priority: P1)

**Goal**: Player can join an existing room by code and see live player list updates.

**Independent Test**: Join with valid code before Phase 1; verify player appears and real-time updates propagate.

### Tests for User Story 2 (TDD)

- [X] T020 [P] [US2] Unit test for join validation (code + name) in app/tests/unit/joinValidation.test.ts
- [X] T021 [P] [US2] Integration test for join-room flow in app/tests/integration/joinRoom.test.ts

### Implementation for User Story 2

- [X] T022 [US2] Implement join-room Firebase transaction in app/src/services/firebase/rooms.ts
- [X] T023 [US2] Implement room listeners (players, status) in app/src/services/firebase/roomListeners.ts
- [X] T024 [P] [US2] Build Join Room UI in app/src/screens/JoinRoomScreen.tsx
- [X] T025 [US2] Update Lobby UI to render player list in app/src/screens/LobbyScreen.tsx
- [X] T026 [US2] Add join flow wiring to store and navigation in app/src/state/roomStore.ts

**Checkpoint**: User Story 2 functional and testable independently

---

## Phase 5: User Story 3 - Distribute Cards in Phase 1 (Priority: P1)

**Goal**: Phase 1 turn-based questions with card distribution and synced results.

**Independent Test**: Complete one turn with answer submission, verify card added and state syncs.

### Tests for User Story 3 (TDD)

- [X] T027 [P] [US3] Unit test for question sequence logic in app/tests/unit/phase1Questions.test.ts
- [X] T028 [P] [US3] Integration test for Phase 1 turn flow in app/tests/integration/phase1Turn.test.ts

### Implementation for User Story 3

- [X] T029 [US3] Implement Phase 1 logic (turns, questions, answers) in app/src/services/game/phase1.ts
- [X] T030 [US3] Implement Phase 1 Firebase updates in app/src/services/firebase/phase1.ts
- [X] T031 [P] [US3] Build Phase 1 screen UI in app/src/screens/Phase1Screen.tsx
- [X] T032 [US3] Update store for Phase 1 state transitions in app/src/state/roomStore.ts

**Checkpoint**: User Story 3 functional and testable independently

---

## Phase 6: User Story 4 - Play Phase 2 Pyramid Game (Priority: P1)

**Goal**: Reveal pyramid cards, allow claims, enforce row limits, and sync results.

**Independent Test**: Reveal one card, process a valid claim, and verify state updates for all players.

### Tests for User Story 4 (TDD)

- [X] T033 [P] [US4] Unit test for pyramid reveal order and row limit in app/tests/unit/phase2Rules.test.ts
- [X] T034 [P] [US4] Integration test for claim + distribution in app/tests/integration/phase2Claim.test.ts

### Implementation for User Story 4

- [X] T035 [US4] Implement Phase 2 logic (pyramid, reveal) in app/src/services/game/phase2.ts
- [X] T036 [US4] Implement claim/distribution Firebase updates in app/src/services/firebase/phase2.ts
- [X] T037 [P] [US4] Build Pyramid UI in app/src/screens/Phase2Screen.tsx
- [X] T038 [US4] Update store for Phase 2 state transitions in app/src/state/roomStore.ts

**Checkpoint**: User Story 4 functional and testable independently

---

## Phase 7: User Story 5 - Challenge System (Priority: P2)

**Goal**: Allow recipients to challenge a claim with prove/admit outcomes.

**Independent Test**: Trigger a challenge, resolve it, and verify drink counts and revealed cards update.

### Tests for User Story 5 (TDD)

- [X] T039 [P] [US5] Unit test for challenge resolution in app/tests/unit/challengeRules.test.ts
- [X] T040 [P] [US5] Integration test for challenge flow in app/tests/integration/challengeFlow.test.ts

### Implementation for User Story 5

- [X] T041 [US5] Implement challenge logic in app/src/services/game/challenge.ts
- [X] T042 [US5] Implement challenge Firebase updates in app/src/services/firebase/challenge.ts
- [X] T043 [P] [US5] Add challenge UI components in app/src/components/ChallengeModal.tsx
- [X] T044 [US5] Wire challenge flow to Phase 2 screen in app/src/screens/Phase2Screen.tsx

**Checkpoint**: User Story 5 functional and testable independently

---

## Phase 8: User Story 6 - End Game Summary (Priority: P2)

**Goal**: Display end-of-game summary with drink totals and highlights.

**Independent Test**: End game after last pyramid card and verify summary data.

### Tests for User Story 6 (TDD)

- [X] T045 [P] [US6] Unit test for summary calculations in app/tests/unit/summary.test.ts
- [X] T046 [P] [US6] Integration test for end-game flow in app/tests/integration/endGame.test.ts

### Implementation for User Story 6

- [X] T047 [US6] Implement summary calculation in app/src/services/game/summary.ts
- [X] T048 [P] [US6] Build End Game screen UI in app/src/screens/EndGameScreen.tsx
- [X] T049 [US6] Wire end-game transition to store/navigation in app/src/state/roomStore.ts and app/src/navigation/RootNavigator.tsx

**Checkpoint**: User Story 6 functional and testable independently

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T050 [P] Add inline API docs and comments in app/src/services/firebase/*
- [X] T051 [P] Add game rules helper text in app/src/screens/Phase1Screen.tsx and app/src/screens/Phase2Screen.tsx
- [X] T052 Run quickstart validation updates in specs/001-react-native-firebase/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - Stories can proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - no story dependencies
- **User Story 2 (P1)**: Can start after Foundational - integrates with room state
- **User Story 3 (P1)**: Can start after Foundational - uses shared models and Firebase layer
- **User Story 4 (P1)**: Can start after Foundational - depends on Phase 1 completion in runtime only
- **User Story 5 (P2)**: Can start after Foundational - depends on Phase 2 runtime flow only
- **User Story 6 (P2)**: Can start after Foundational - depends on end of game runtime flow only

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before screens
- Core implementation before integration

### Parallel Opportunities

- Setup tasks marked [P] can run in parallel
- Foundational tasks marked [P] can run in parallel
- User story tests marked [P] can run in parallel
- UI components and Firebase services in different files can run in parallel

---

## Parallel Example: User Story 1

- Task: "Unit test for room code generation in app/tests/unit/roomCode.test.ts"
- Task: "Integration test for create-room flow in app/tests/integration/createRoom.test.ts"
- Task: "Build Create Room UI in app/src/screens/CreateRoomScreen.tsx"

---

## Parallel Example: User Story 3

- Task: "Unit test for question sequence logic in app/tests/unit/phase1Questions.test.ts"
- Task: "Integration test for Phase 1 turn flow in app/tests/integration/phase1Turn.test.ts"
- Task: "Build Phase 1 screen UI in app/src/screens/Phase1Screen.tsx"

---

## Parallel Example: User Story 4

- Task: "Unit test for pyramid reveal order and row limit in app/tests/unit/phase2Rules.test.ts"
- Task: "Integration test for claim + distribution in app/tests/integration/phase2Claim.test.ts"
- Task: "Build Pyramid UI in app/src/screens/Phase2Screen.tsx"

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate: User Story 1 tests + manual room creation flow

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. User Story 1 → Test independently → Demo MVP
3. User Story 2 → Test independently → Demo join flow
4. User Story 3 → Test independently → Demo Phase 1
5. User Story 4 → Test independently → Demo Phase 2
6. User Story 5 → Test independently → Demo challenges
7. User Story 6 → Test independently → Demo end summary
