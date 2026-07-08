import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import auth from '@react-native-firebase/auth';

export default function HomeScreen() {
  const handleSignOut = () => {
    auth().signOut();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🚗</Text>
      <Text style={styles.title}>Driver Dashboard</Text>
      <Text style={styles.text}>
        Welcome! Your account is approved and active. You are now ready to receive passenger requests.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out / Go Offline</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f9f9f9' },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  text: { fontSize: 16, textAlign: 'center', color: '#666', lineHeight: 24, marginBottom: 40 },
  button: { width: '100%', height: 50, backgroundColor: '#ff3b30', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});