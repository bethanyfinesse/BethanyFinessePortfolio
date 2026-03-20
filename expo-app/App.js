import React from 'react';
import { Text, View, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>BridgeMind — Expo demo</Text>
      <Text style={styles.paragraph}>
        This is a minimal Expo app added to the repository so you can open it in Expo Go.
      </Text>
      <Text style={styles.small}>
        Run: npm install && npx expo start
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    marginBottom: 16,
  },
  small: {
    fontSize: 12,
    color: '#666'
  }
});
