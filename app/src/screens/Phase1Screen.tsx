import React from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { getPhase1Question } from '../services/game/phase1';
import { submitPhase1Answer } from '../services/firebase/phase1';
import { roomActions, useRoomStore } from '../state/roomStore';
import { toErrorMessage } from '../utils/errors';

export default function Phase1Screen() {
  const room = useRoomStore((state) => state.room);
  const playerId = useRoomStore((state) => state.playerId);
  const loading = useRoomStore((state) => state.loading);
  const error = useRoomStore((state) => state.error);
  const questionIndex = room?.gameState?.phase1?.questionIndex ?? 0;
  const question = getPhase1Question(questionIndex) ?? 'Get ready...';
  const isActive = room?.currentTurnPlayerId === playerId;

  const handleSubmit = async () => {
    if (!room || !playerId) {
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const updated = await submitPhase1Answer({ code: room.code, playerId, answer: 'tap' });
      roomActions.setRoom(updated);
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phase 1</Text>
      <Text style={styles.question}>{question}</Text>
      <Text style={styles.helperText}>Answer to receive a card. Wrong answers still deal a card.</Text>
      {isActive ? (
        <Pressable style={styles.primaryButton} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Answer</Text>}
        </Pressable>
      ) : (
        <Text style={styles.subtitle}>Waiting for your turn...</Text>
      )}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  question: { fontSize: 18, marginBottom: 20, textAlign: 'center' },
  helperText: { fontSize: 12, color: '#666', marginBottom: 16, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666' },
  primaryButton: {
    backgroundColor: '#2F80ED',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  errorText: { marginTop: 12, color: '#B00020' },
});
