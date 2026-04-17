import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function TeleprompterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Teleprompter</Text>
      <TextInput
        multiline
        placeholder="Write your script here..."
        style={styles.editor}
        defaultValue="Welcome everyone, today we will cover the top three strategies for better content delivery..."
      />
      <View style={styles.controlCard}>
        <Text style={styles.label}>Auto-scroll speed</Text>
        <Text style={styles.value}>1.2x</Text>
      </View>
      <View style={styles.controlCard}>
        <Text style={styles.label}>Mirror mode</Text>
        <Text style={styles.value}>Off</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F6F7FB' },
  heading: { fontSize: 26, fontWeight: '800', marginBottom: 12, color: '#111827' },
  editor: {
    minHeight: 220,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 14,
    textAlignVertical: 'top',
    marginBottom: 12
  },
  controlCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10
  },
  label: { fontWeight: '600', color: '#111827' },
  value: { color: '#4F46E5', fontWeight: '700' }
});
