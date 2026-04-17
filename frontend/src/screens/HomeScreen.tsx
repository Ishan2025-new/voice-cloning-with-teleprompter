import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppCard } from '../components/AppCard';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Dashboard</Text>
      <View style={styles.analyticsRow}>
        <AppCard title="18" subtitle="Recordings" />
        <AppCard title="124m" subtitle="Voice usage" />
      </View>
      <AppCard title="Continue Project" subtitle="Brand intro video – last edited 2h ago" />
      <AppCard title="Quick Action" subtitle="Train a new voice profile" />
      <AppCard title="AI Suggestions" subtitle="Add emphasis pauses to improve delivery" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB' },
  content: { padding: 16 },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 12, color: '#111827' },
  analyticsRow: { flexDirection: 'row', gap: 8 }
});
