# Data Model

## Entities

### Room
- **Fields**:
  - `code` (string, 4–6 alphanumeric, unique)
  - `hostPlayerId` (string)
  - `status` (enum: `waiting`, `phase1`, `phase2`, `ended`)
  - `createdAt` (server timestamp)
  - `updatedAt` (server timestamp)
  - `lastActivityAt` (server timestamp)
  - `currentTurnPlayerId` (string)
  - `phase` (object)
- **Relationships**:
  - `players` (map of Player by `playerId`)
  - `gameState` (1:1)
  - `actionLog` (1:many)
- **Validation**:
  - `code` must be unique and immutable once created.
  - `status` transitions must be sequential.

### Player
- **Fields**:
  - `id` (string, client-generated)
  - `displayName` (string, 2–20 chars)
  - `joinedAt` (server timestamp)
  - `isConnected` (boolean)
  - `turnOrder` (number)
  - `drinkCount` (number)
  - `hand` (array of Card refs, max 5)
  - `revealedCards` (array of Card refs)
- **Relationships**:
  - belongs to Room
- **Validation**:
  - `displayName` unique within a room.
  - `hand` cannot exceed 5 cards in Phase 1.

### Card
- **Fields**:
  - `id` (string)
  - `rank` (enum: 2–10, J, Q, K, A)
  - `suit` (enum: spades, hearts, diamonds, clubs)
- **Relationships**:
  - referenced by Player hand, Pyramid slots, or revealed cards
- **Validation**:
  - Card uniqueness enforced within a deck or pyramid.

### GameState
- **Fields**:
  - `deck` (array of Card refs)
  - `phase1` (object)
    - `questionIndex` (0–4)
    - `turnIndex` (number)
  - `phase2` (object)
    - `pyramid` (array of 15 Card refs)
    - `revealedIndex` (0–14)
    - `rowLimit` (number, derived by row)
- **Relationships**:
  - belongs to Room
- **Validation**:
  - `revealedIndex` increments by 1 only.

### Challenge
- **Fields**:
  - `id` (string)
  - `pyramidCardId` (Card ref)
  - `distributorPlayerId` (string)
  - `challengerPlayerId` (string)
  - `revealedCardIds` (array of Card refs)
  - `outcome` (enum: `challenger_wins`, `distributor_wins`)
  - `createdAt` (server timestamp)
- **Relationships**:
  - belongs to Room
- **Validation**:
  - Only the drink recipient can challenge.
  - Only one active challenge per revealed pyramid card.

### ActionLog
- **Fields**:
  - `id` (string)
  - `type` (enum: `room_created`, `player_joined`, `phase_started`, `answer_submitted`, `drink_distributed`, `challenge_started`, `challenge_resolved`, `card_revealed`)
  - `actorPlayerId` (string)
  - `payload` (object)
  - `createdAt` (server timestamp)
- **Relationships**:
  - belongs to Room

## State Transitions

### Room Status
- `waiting` → `phase1` when host starts and at least 2 players present
- `phase1` → `phase2` when all players have 5 cards
- `phase2` → `ended` when all 15 pyramid cards resolved

### Player Connection
- `isConnected=false` with `lastSeenAt` tracked on disconnect
- reconnect allowed to restore state if `room.status != ended`
