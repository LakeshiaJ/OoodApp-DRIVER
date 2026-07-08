import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Valid Screen Imports
import DriverSignupScreen from '../screens/DriverSignupScreen';
import DriverOnboarding from '../screens/DriverOnboarding';

// Safe Inline Replacement for the missing Waiting Screen file
const WaitingScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
    <ActivityIndicator size="large" color="#FF9900" />
    <Text style={{ marginTop: 10, color: '#333' }}>Loading application...</Text>
  </View>
);

// Safe Inline Replacement for the missing Home Screen file
const HomeScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#333' }}>Driver Home Screen</Text>
    <Text style={{ marginTop: 5, color: '#666' }}>App connected successfully!</Text>
  </View>
);

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          const driverDoc = await firestore().collection('drivers').doc(currentUser.uid).get();
        } catch (error) {
          console.error("Error fetching driver data:", error);
        }
      }

      if (initializing) setInitializing(false);
    });

    return subscriber; 
  }, [initializing]);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#FF9900" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Waiting" component={WaitingScreen} />
          </>
        ) : (rx
          <>
            <Stack.Screen name="DriverSignup" component={DriverSignupScreen} />
            <Stack.Screen name="DriverOnboarding" component={DriverOnboarding} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}