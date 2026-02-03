# Feature Specification: Multiplayer Pyramid Game

**Feature Branch**: `001-react-native-firebase`  
**Created**: 2026-02-03  
**Status**: Draft  
**Input**: User description: "Créer une application multijoueur permettant de jouer au jeu de la Pyramide sur plusieurs téléphones, sans création de compte, via un système de salons accessibles par code. Stack demandée: React Native + Firebase Realtime Database."

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Create Game Room (Priority: P1)

A player launches the app, chooses a name, and creates a game room to invite others.

**Why this priority**: Core entry point for the game. Without room creation, no multiplayer game is possible. MVP requires this as the foundation.

**Independent Test**: Can be fully tested by creating a room, verifying a unique code is generated, verifying the creator becomes host, and confirming the room is accessible by others. Delivers immediate player value: hosting a game party.

**Acceptance Scenarios**:

1. **Given** the app is launched for the first time, **When** the player enters a name and taps "Create Room", **Then** a unique room code (4-6 characters) is generated and displayed
2. **Given** a room is created, **When** the creator views the room, **Then** they see their name, the room code, and a "Waiting for players" status
3. **Given** a room code is generated, **When** the creator shares it, **Then** other players can enter this code to join
4. **Given** the creator is in the room, **When** other players have not yet joined, **Then** no game has started and the creator sees an option to start or wait

---

### User Story 2 - Join Game Room (Priority: P1)

Players join an existing room by entering a code and choosing a name, immediately seeing the current game state.

**Why this priority**: P1 - Players need to join created rooms. This story enables the multiplayer aspect. Depends on User Story 1 but independently testable as the "join flow."

**Independent Test**: Can be fully tested by having a player join an active room with a code, verifying their name appears in the player list, confirming they receive real-time updates (if game has started), and can see current game state. Delivers value: ability for multiple people to play together.

**Acceptance Scenarios**:

1. **Given** another player has the room code, **When** they enter their name and the room code **before Phase 1 starts**, **Then** they are added to the player list and see all players in the room
2. **Given** Phase 1 has started, **When** a new player tries to join with a room code, **Then** they receive a "Game in progress - cannot join now" message and are directed to wait for the next game
3. **Given** a player is in a room before Phase 1 starts, **When** another player joins, **Then** all players instantly see the new player join (real-time update)
4. **Given** a player is in a room, **When** they try to join again with a different name, **Then** they either see an error or are identified as the same player

---

### User Story 3 - Distribute Cards in Phase 1 (Priority: P1)

During Phase 1, players take turns answering questions to receive 5 cards. Each player answers once per question, and the system tracks progress.

**Why this priority**: P1 - Core game mechanic. Cannot progress to Phase 2 without Phase 1. Independently testable as the card distribution flow.

**Independent Test**: Can be fully tested by completing one full Phase 1 turn (one player answers one question, gets a card, all players see result) and verifying card count increases, hand is updated. Delivers value: measurable game progress and player agency.

**Acceptance Scenarios**:

1. **Given** Phase 1 has started, **When** it is Player A's turn and Question 1 is displayed, **Then** only Player A sees the interactive question on their screen
2. **Given** Player A is answering a question, **When** they select their answer, **Then** all players see the question and the answer (correct/incorrect) immediately
3. **Given** an answer is correct, **When** the player distributes a drink, **Then** the recipient is marked, all players see the action, and a card is added to the player's hand
4. **Given** an answer is incorrect, **When** the player's drink is counted, **Then** a card is still added to their hand and all players see the update
5. **Given** Player A has answered all 5 questions, **When** all players have 5 cards each, **Then** Phase 1 ends and Phase 2 starts automatically

---

### User Story 4 - Play Phase 2 Pyramid Game (Priority: P1)

During Phase 2, a pyramid of 15 cards is revealed one by one. Players claim to have matching cards and distribute drinks, with a limit per row.

**Why this priority**: P1 - Main gameplay loop. Without Phase 2, the game is incomplete. Independently testable as a pyramid revelation turn cycle.

**Independent Test**: Can be fully tested by revealing one pyramid card, having one player claim to have it, distributing drinks within the row limit, and verifying all players see the update. Delivers value: core game interaction and strategy.

**Acceptance Scenarios**:

1. **Given** Phase 2 starts, **When** the pyramid is displayed, **Then** all players see a pyramid of 15 cards in 5 rows (5-4-3-2-1 from bottom to top)
2. **Given** the first card is revealed, **When** players see the card rank/suit, **Then** any player can announce they have this card and choose to distribute drinks
3. **Given** a player chooses to distribute drinks for a row 5 card, **When** they try to distribute 5 drinks, **Then** the system blocks this (max 3) and shows an error
4. **Given** valid drinks are distributed in a turn, **When** the action is confirmed, **Then** all players see who distributed and who received
5. **Given** a pyramid card is revealed, **When** recipients choose to drink or challenge, **Then** the system waits for all responses before moving to the next card

---

### User Story 5 - Challenge System (Priority: P2)

Players can challenge a distributor's claim to have the card. The challenger chooses to prove or admit, affecting drink counts.

**Why this priority**: P2 - Adds depth and strategy to Phase 2. Independently testable as a challenge flow (prove/admit scenarios).

**Independent Test**: Can be fully tested by having a player be challenged, proving with cards, and verifying drink counts double for the challenger. Delivers value: bluffing mechanic and strategic depth.

**Acceptance Scenarios**:

1. **Given** a player has distributed drinks for a card, **When** another player taps "Challenge", **Then** the distributor sees options to "Prove" or "Admit"
2. **Given** a distributor chooses "Prove", **When** they reveal one or more cards from their hand, **Then** all revealed cards stay visible for the rest of the game
3. **Given** all revealed cards match the pyramid card, **When** the proof is verified, **Then** the challenger drinks DOUBLE the original amount
4. **Given** a revealed card does not match the pyramid card, **When** verification completes, **Then** the distributor drinks DOUBLE the original amount
5. **Given** a distributor chooses "Admit" without revealing, **When** confirmed, **Then** the distributor drinks DOUBLE and no cards are revealed

---

### User Story 6 - End Game Summary (Priority: P2)

After the final pyramid card, the game ends and shows a summary of total drinks per player and key moments.

**Why this priority**: P2 - Provides closure and replay value. Independently testable as a summary display flow.

**Independent Test**: Can be fully tested by reaching game end, verifying drink totals are calculated correctly, and confirming all players see the same summary. Delivers value: game completion feedback and engagement tracking.

**Acceptance Scenarios**:

1. **Given** all 15 pyramid cards have been revealed, **When** the game ends, **Then** an "End Game" screen displays the total drinks consumed by each player
2. **Given** the end screen is shown, **When** players view it, **Then** they see: (a) total drinks per player, (b) largest single challenge (most drinks distributed in one turn), (c) player who distributed the most drinks overall
3. **Given** the game has ended, **When** a player taps a button, **Then** they can return to the room lobby to start a new game or leave

### Edge Cases

- What happens if a player closes the app mid-game? (Room persists; player can rejoin)
- What happens if all players leave a room? (Room is deleted; code can be reused)
- What happens if a room has only 1 player and they never start? (Room remains open until deleted or game starts)
- What happens if a player enters an invalid room code? (Error message shown; they remain on the join screen)
- What happens if a room code collision occurs? (System regenerates a new code; collision is virtually impossible with 6-char code)
- What happens if a player tries to answer/act out of turn? (Action is blocked; user is shown "Not your turn" message)
- What happens if multiple challenges occur on the same pyramid card? (Each challenge is resolved sequentially; second challenger must wait for first challenge outcome before acting)

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

**Room Management:**

- **FR-001**: System MUST generate a unique room code (4-6 alphanumeric characters) upon room creation, displayed immediately to the creator
- **FR-002**: System MUST allow players to join a room by entering a valid code and choosing a display name (no account required), but ONLY before Phase 1 starts
- **FR-003**: System MUST display an error message "Game in progress - cannot join now" and prevent joins once Phase 1 has begun
- **FR-004**: System MUST display real-time player list to all players in a room, updating as players join or leave
- **FR-005**: System MUST remove a room from the system after 24 hours of inactivity or when the last player leaves
- **FR-006**: System MUST prevent duplicate room codes from being issued during the same session

**Phase 1 - Card Distribution:**

- **FR-010**: System MUST enforce a fixed turn order and display the current player to all players
- **FR-011**: System MUST present exactly one question per turn in the fixed sequence: Red/Black → Plus/Minus → Inside/Outside → Suit → Exact Card
- **FR-012**: System MUST only display the interactive question to the active player; other players see a read-only view
- **FR-013**: System MUST validate the answer and show all players the result (correct/incorrect) immediately
- **FR-014**: System MUST allow a player with a correct answer to distribute 1 drink to another player; with an incorrect answer, the player drinks 1
- **FR-015**: System MUST add a card to the active player's hand after each question and display card count to that player only
- **FR-016**: System MUST prevent players from viewing other players' cards at any time
- **FR-017**: System MUST end Phase 1 automatically when all players have exactly 5 cards and transition to Phase 2

**Phase 2 - Pyramid Game:**

- **FR-020**: System MUST generate a 15-card pyramid (5-4-3-2-1 rows) shuffled from a standard deck, with cards hidden initially
- **FR-021**: System MUST reveal pyramid cards one by one from the bottom row upward
- **FR-022**: System MUST allow any player to claim ownership of the revealed card and distribute drinks to any player(s)
- **FR-023**: System MUST enforce drink distribution limits per row: Row 5 (max 3), Row 4 (max 6), Row 3 (max 9), Row 2 (max 12), Row 1 (max 3 "cul sec")
- **FR-024**: System MUST block distributions that exceed the row limit and show an error message
- **FR-025**: System MUST allow players to pass (skip distributing) if they choose

**Challenge System:**

- **FR-030**: System MUST allow a drink recipient to challenge the distributor when receiving drinks
- **FR-031**: System MUST present the challenged player with "Prove" or "Admit" options
- **FR-032**: System MUST allow the player to reveal one or more cards when choosing "Prove"; all revealed cards remain visible until game end
- **FR-033**: System MUST compare revealed cards to the pyramid card and determine winner of the challenge
- **FR-034**: System MUST apply double drinks to the loser of the challenge (challenger or distributor)
- **FR-035**: System MUST track all challenges and their outcomes for the end-game summary

**Real-Time Synchronization:**

- **FR-040**: System MUST synchronize all player actions within 2 seconds of occurrence (network latency permitting)
- **FR-041**: System MUST handle player reconnection gracefully, restoring the player's game state without losing progress
- **FR-042**: System MUST ensure all players see the same pyramid card revealed at the same time, in the same order
- **FR-043**: System MUST use Firebase Realtime Database listeners to propagate game state updates to all clients

**Data Persistence:**

- **FR-050**: System MUST track each player's drink count throughout the game with accuracy
- **FR-051**: System MUST store revealed cards from challenges and display them for the duration of the game
- **FR-052**: System MUST store game history (room code, players, total drinks per player, key moments) for optional post-game review
- **FR-053**: System MUST persist game state and actions in Firebase Realtime Database

### Key Entities *(include if feature involves data)*

- **Room**: Represents a multiplayer game session. Attributes: unique code, creator name, player list, creation timestamp, current phase (setup/phase1/phase2/ended), game state
- **Player**: Represents a participant in a room. Attributes: name, hand (5 cards in Phase 1+), drink count, current turn order position, revealed cards (if challenged)
- **Card**: Represents a standard playing card. Attributes: rank (2-10, J, Q, K, A), suit (♠ ♥ ♦ ♣), location (deck, player hand, pyramid, revealed publicly)
- **Pyramid**: Represents the 15-card structure in Phase 2. Attributes: card list (5 rows), reveal order, current row/position
- **Challenge**: Represents a dispute over a card claim. Attributes: distributor, challenger, pyramid card, distributor cards revealed, outcome (challenge won/lost), drinks doubled
- **GameSession**: Represents a complete game instance. Attributes: room, players, phase history, actions log, start/end timestamps

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: Players can create and join a room in under 30 seconds (name entry + code generation/entry)
- **SC-002**: All in-game actions (card reveal, drink distribution, challenge, answer submission) are synchronized across all players within 2 seconds
- **SC-003**: A complete game (Phase 1 + Phase 2) takes 15-45 minutes depending on player count (5 questions × N players + 15 pyramid cards)
- **SC-004**: 95% of drink distributions are executed correctly without validation errors on first attempt (system blocks invalid actions)
- **SC-005**: Players can understand game rules and play without prior knowledge by reading in-app help or observing the first 2 turns (task completion rate > 90% for first-time players)
- **SC-006**: The system maintains consistent state across all player devices with zero data loss during gameplay (100% action persistence)
- **SC-007**: Room codes are memorable and easy to communicate verbally (4-6 character alphanumeric; confusion rate < 5%)

---

## Assumptions

1. **Network Connectivity**: All players have stable internet connections; offline play is out of scope
2. **Standard Deck**: Card deck is a standard 52-card French deck (no jokers)
3. **No Authentication**: Authentication is out of scope; room access is code-based
4. **Single Room = Single Game**: Each room represents exactly one game session; no multiple concurrent games in one room
5. **Player Count**: Minimum 2 players, maximum 10 players per room (no explicit limit stated; 10 is reasonable for real-time sync)
6. **Turn Order**: Turn order is determined by join sequence (first to join plays first in Phase 1)
7. **Mobile-First UI**: App is optimized for phone screens (portrait orientation); tablet/desktop support is out of scope
8. **No Scoring System**: Game is social/fun-based, not competitive with ranked scoring; total drinks is the only metric
9. **Stateless Play**: Each game is independent; no season rankings, achievements, or persistent stats across games
10. **Challenge Rules**: Only the recipient of drinks can challenge; the distributor cannot challenge their own claim
11. **Tech Stack**: The client is built in React Native and uses Firebase Realtime Database for synchronization and persistence
