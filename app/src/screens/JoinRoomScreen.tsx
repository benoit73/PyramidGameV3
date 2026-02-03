import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { joinRoom } from '../services/firebase/rooms';
import { validateJoinInput } from '../services/game/joinValidation';
import { roomActions, useRoomStore } from '../state/roomStore';
import { toErrorMessage } from '../utils/errors';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function JoinRoomScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [displayName, setDisplayName] = useState('');
  const [code, setCode] = useState('');
  const loading = useRoomStore((state) => state.loading);
  const error = useRoomStore((state) => state.error);

  const handleJoin = async () => {
    const validation = validateJoinInput({ displayName, code });
    if (!validation.valid) {
      roomActions.setError(validation.error ?? 'Invalid input');
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const room = await joinRoom({ displayName: displayName.trim(), code: code.trim() });
      roomActions.setRoom(room);
      const joined = Object.values(room.players).find(
        (player) => player.displayName.toLowerCase() === displayName.trim().toLowerCase(),
      );
      roomActions.setPlayerId(joined?.id ?? null);
      navigation.navigate('Lobby');
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join Room</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
      />
      <TextInput
        style={styles.input}
        placeholder="Room code"
        value={code}
        onChangeText={setCode}
        autoCapitalize="characters"
      />
      <Pressable style={styles.primaryButton} onPress={handleJoin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Join</Text>}
      </Pressable>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#2F80ED',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  errorText: { marginTop: 12, color: '#B00020' },
});
