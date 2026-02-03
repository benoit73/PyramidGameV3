import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { calculateSummary } from '../services/game/summary';
import { useRoomStore } from '../state/roomStore';

export default function EndGameScreen() {
  const room = useRoomStore((state) => state.room);
  const summary = room ? calculateSummary(room.players ?? {}) : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Game Summary</Text>
      {!summary ? (
        <Text style={styles.subtitle}>No summary available.</Text>
      ) : (
        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {summary.totals.map((item) => (
            <View key={item.playerId} style={styles.row}>
              <Text style={styles.player}>{item.displayName}</Text>
              <Text style={styles.count}>{item.drinkCount}</Text>
            </View>
          ))}
          {summary.topDrinker ? (
            <Text style={styles.highlight}>
              Top drinker: {summary.topDrinker.displayName} ({summary.topDrinker.drinkCount})
            </Text>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center' },
  list: { flex: 1 },
  listContent: { paddingBottom: 24 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  player: { fontSize: 16 },
  count: { fontSize: 16, fontWeight: '600' },
  highlight: { marginTop: 16, fontSize: 14, color: '#2F80ED', textAlign: 'center' },
});
