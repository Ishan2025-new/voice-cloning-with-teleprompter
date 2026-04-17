import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function RecordingStudioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recording Studio</Text>
      <View style={styles.preview}>
        <Text style={styles.previewText}>Camera + Teleprompter Overlay Preview</Text>
      </View>
      <View style={styles.controlsRow}>
        <View style={styles.pill}><Text style={styles.pillText}>Denoise: On</Text></View>
        <View style={styles.pill}><Text style={styles.pillText}>Voice Playback: On</Text></View>
      </View>
      <View style={styles.recordButton}><Text style={styles.recordText}>Start Recording</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB', padding: 16 },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 12, color: '#111827' },
  preview: {
    height: 320,
    borderRadius: 20,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center'
  },
  previewText: { color: '#D1D5DB' },
  controlsRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  pill: { backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  pillText: { color: '#374151', fontWeight: '600' },
  recordButton: {
    marginTop: 16,
    backgroundColor: '#EF4444',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center'
  },
  recordText: { color: '#FFFFFF', fontWeight: '700' }
});
