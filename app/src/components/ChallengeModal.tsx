import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface ChallengeModalProps {
  onProve: () => void;
  onAdmit: () => void;
}

export default function ChallengeModal({ onProve, onAdmit }: ChallengeModalProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Challenge</Text>
      <Text style={styles.subtitle}>Prove you have the card or admit.</Text>
      <View style={styles.actions}>
        <Pressable style={styles.primaryButton} onPress={onProve}>
          <Text style={styles.primaryText}>Prove</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={onAdmit}>
          <Text style={styles.secondaryText}>Admit</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 12 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
  primaryButton: {
    backgroundColor: '#2F80ED',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  primaryText: { color: '#fff', fontWeight: '600' },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#2F80ED',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  secondaryText: { color: '#2F80ED', fontWeight: '600' },
});
