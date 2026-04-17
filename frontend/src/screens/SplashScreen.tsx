import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Cloning</Text>
      <Text style={styles.subtitle}>with Teleprompter</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B1020' },
  title: { fontSize: 32, color: '#FFFFFF', fontWeight: '800' },
  subtitle: { marginTop: 4, fontSize: 16, color: '#A5B4FC' }
});
