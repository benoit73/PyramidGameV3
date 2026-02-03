import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createRoom } from '../services/firebase/rooms';
import { roomActions, useRoomStore } from '../state/roomStore';
import { toErrorMessage } from '../utils/errors';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function CreateRoomScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [displayName, setDisplayName] = useState('');
  const loading = useRoomStore((state) => state.loading);
  const error = useRoomStore((state) => state.error);

  const handleCreateRoom = async () => {
    if (displayName.trim().length < 2) {
      roomActions.setError('Name must be at least 2 characters');
      return;
    }
    try {
      roomActions.setLoading(true);
      roomActions.setError(null);
      const room = await createRoom({ displayName: displayName.trim() });
      roomActions.setRoom(room);
      roomActions.setPlayerId(room.hostPlayerId);
      navigation.navigate('Lobby');
    } catch (err) {
      roomActions.setError(toErrorMessage(err));
    } finally {
      roomActions.setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Room</Text>
      <Text style={styles.subtitle}>Enter a name to host a game</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
      />
      <Pressable style={styles.primaryButton} onPress={handleCreateRoom} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create</Text>}
      </Pressable>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 8 },
  subtitle: { fontSize: 14, marginBottom: 20, color: '#444' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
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
