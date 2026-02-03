import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { roomActions, useRoomStore } from '../state/roomStore';
import { onRoomValue } from '../services/firebase/roomListeners';

export default function LobbyScreen() {
  const room = useRoomStore((state) => state.room);
  const players = room ? Object.values(room.players ?? {}) : [];

  useEffect(() => {
    if (!room?.code) {
      return;
    }
    const unsubscribe = onRoomValue(room.code, (updated) => {
      if (updated) {
        roomActions.setRoom(updated);
      }
    });
    return () => unsubscribe();
  }, [room?.code]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lobby</Text>
      {!room ? (
        <Text style={styles.subtitle}>No room loaded.</Text>
      ) : (
        <>
          <Text style={styles.subtitle}>Room Code</Text>
          <Text style={styles.code}>{room.code}</Text>
          <Text style={styles.sectionTitle}>Players</Text>
          <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
            {players.map((player) => (
              <View key={player.id} style={styles.playerRow}>
                <Text style={styles.playerName}>{player.displayName}</Text>
                <Text style={styles.playerMeta}>#{player.turnOrder + 1}</Text>
              </View>
            ))}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center' },
  code: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  list: { flex: 1 },
  listContent: { paddingBottom: 24 },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  playerName: { fontSize: 16 },
  playerMeta: { fontSize: 14, color: '#999' },
});
