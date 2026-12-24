import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';

// Import your real screens
import DriverSignupScreen from '../screens/DriverSignupScreen';
import DriverOnboarding from '../screens/DriverOnboarding';
import Waitingscreen from '../screens/Waitingscreen';
import HomeScreen from '../HomeScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
      setUser(null);
    }
  };

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="DriverSignup">
              {(props) => (
                <DriverSignupScreen
                  {...props}
                  onLoginSuccess={(loggedInUser) =>
                    setUser(loggedInUser || { email: 'driver@joli.app' })
                  }
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="DriverOnboarding" component={DriverOnboarding} />
            <Stack.Screen name="Waitingscreen" component={Waitingscreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home">
              {(props) => <HomeScreen {...props} onSignOut={handleSignOut} />}
            </Stack.Screen>
            <Stack.Screen name="DriverOnboarding" component={DriverOnboarding} />
            <Stack.Screen name="Waitingscreen" component={Waitingscreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}