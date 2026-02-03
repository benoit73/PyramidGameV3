import { useSyncExternalStore } from 'react';
import type { Room } from '../models/Room';

export interface RoomStoreState {
  room: Room | null;
  playerId: string | null;
  loading: boolean;
  error: string | null;
}

const listeners = new Set<() => void>();
let state: RoomStoreState = {
  room: null,
  playerId: null,
  loading: false,
  error: null,
};

const emitChange = () => {
  listeners.forEach((listener) => listener());
};

export const roomStore = {
  getState: () => state,
  setState: (partial: Partial<RoomStoreState>) => {
    state = { ...state, ...partial };
    emitChange();
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export const roomActions = {
  setRoom: (room: Room | null) => roomStore.setState({ room }),
  setPlayerId: (playerId: string | null) => roomStore.setState({ playerId }),
  setLoading: (loading: boolean) => roomStore.setState({ loading }),
  setError: (error: string | null) => roomStore.setState({ error }),
  reset: () =>
    roomStore.setState({
      room: null,
      playerId: null,
      loading: false,
      error: null,
    }),
};

export const useRoomStore = <T>(selector: (s: RoomStoreState) => T): T =>
  useSyncExternalStore(roomStore.subscribe, () => selector(roomStore.getState()));
