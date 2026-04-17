import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppCard } from '../components/AppCard';

export default function VoiceLabScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Voice Lab</Text>
      <AppCard title="Voice Profiles" subtitle="3 profiles available • 1 training in progress" />
      <AppCard title="Upload Samples" subtitle="Recommended: 3-5 minutes clear speech" />
      <View style={styles.tuningCard}>
        <Text style={styles.tuningTitle}>Voice Tuning</Text>
        <Text style={styles.tuningRow}>Pitch: +1</Text>
        <Text style={styles.tuningRow}>Speed: 0.95x</Text>
        <Text style={styles.tuningRow}>Tone: Warm</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB' },
  content: { padding: 16 },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 12, color: '#111827' },
  tuningCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  tuningTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8, color: '#111827' },
  tuningRow: { marginBottom: 4, color: '#4B5563' }
});
