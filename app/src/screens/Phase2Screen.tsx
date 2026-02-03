import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import ChallengeModal from '../components/ChallengeModal';
import { submitChallenge } from '../services/firebase/challenge';
import { claimCard, revealNextCard } from '../services/firebase/phase2';
import { roomActions, useRoomStore } from '../state/roomStore';
import { toErrorMessage } from '../utils/errors';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function Phase2Screen() {
  const [showChallenge, setShowChallenge] = useState(false);
  const room = useRoomStore((state) => state.room);
  const playerId = useRoomStore((state) => state.playerId);
  const loading = useRoomStore((state) => state.loading);
  const error = useRoomStore((state) => state.error);
  const revealedIndex = room?.gameState?.phase2?.revealedIndex ?? -1;
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    if (room?.status === 'ended') {
      navigation.navigate('EndGame');
    }
  }, [room?.status, navigation]);

  const handleReveal = async () => {
    if (!room) {
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const updated = await revealNextCard({ code: room.code });
      roomActions.setRoom(updated);
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  const handleClaim = async () => {
    if (!room || !playerId) {
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const updated = await claimCard({
        code: room.code,
        playerId,
        recipients: [playerId],
        drinkCount: 1,
      });
      roomActions.setRoom(updated);
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  const handleChallenge = async (action: 'prove' | 'admit') => {
    if (!room || !playerId) {
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const updated = await submitChallenge({
        code: room.code,
        distributorId: playerId,
        challengerId: playerId,
        action,
        revealedMatches: action === 'prove',
        drinkCount: 1,
      });
      roomActions.setRoom(updated);
      setShowChallenge(false);
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phase 2</Text>
      <Text style={styles.subtitle}>Revealed card index: {revealedIndex}</Text>
      <Text style={styles.helperText}>Row limits: 3 / 6 / 9 / 12 / 3 drinks</Text>
      <Pressable style={styles.primaryButton} onPress={handleReveal} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Reveal Card</Text>}
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={handleClaim} disabled={loading}>
        <Text style={styles.secondaryText}>Claim & Distribute</Text>
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={() => setShowChallenge(true)}>
        <Text style={styles.secondaryText}>Challenge</Text>
      </Pressable>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {showChallenge ? (
        <View style={styles.modal}>
          <ChallengeModal
            onProve={() => handleChallenge('prove')}
            onAdmit={() => handleChallenge('admit')}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  helperText: { fontSize: 12, color: '#666', marginBottom: 14 },
  primaryButton: {
    backgroundColor: '#2F80ED',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginBottom: 12,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#2F80ED',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
    marginBottom: 10,
  },
  secondaryText: { color: '#2F80ED', fontWeight: '600' },
  errorText: { marginTop: 12, color: '#B00020' },
  modal: { marginTop: 20, width: '100%' },
});
