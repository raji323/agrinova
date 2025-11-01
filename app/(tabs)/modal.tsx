import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📩 Message Center</Text>
      <Text style={styles.text}>✅ Login Successful: Welcome Farmer!</Text>
      <Text style={styles.text}>🌧 Weather Alert: Rain expected in 2 hours.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E8F5E9' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1B5E20', marginBottom: 20 },
  text: { fontSize: 18, color: '#33691E', marginBottom: 10, textAlign: 'center' },
});
