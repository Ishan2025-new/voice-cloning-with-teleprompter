import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppCard } from '../components/AppCard';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create faster, sound better.</Text>
      <AppCard title="Clone your voice" subtitle="Train multiple voice profiles from sample clips." />
      <AppCard title="Read with confidence" subtitle="Use AI-synced teleprompter auto-scroll while recording." />
      <AppCard title="Export anywhere" subtitle="Publish HD video/audio in creator-ready formats." />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F6F7FB', justifyContent: 'center' },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 16, color: '#111827' }
});
