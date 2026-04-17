import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppCard } from '../components/AppCard';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile & Settings</Text>
      <AppCard title="Theme" subtitle="System (Light/Dark supported)" />
      <AppCard title="Export Defaults" subtitle="Video: MP4 • Audio: WAV" />
      <AppCard title="Privacy" subtitle="Voice consent and retention controls" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F6F7FB' },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 12, color: '#111827' }
});
