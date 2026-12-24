import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import DriverMap from '../components/DriverMap';
export default function WaitingScreen() {
return (
    <View style={styles.container}>
      <Text style={styles.title}>⏳ Under Review</Text>
      <Text style={styles.text}>Your vehicle documents are being checked by the admin team.</Text>
      <View style={styles.mapBox}>
        <DriverMap />
      </View>
      <Button title="Log Out" color="red" onPress={() => auth().signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  text: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 20 },
  mapBox: { width: '100%', height: 250, marginBottom: 20, borderRadius: 10, overflow: 'hidden' },
});