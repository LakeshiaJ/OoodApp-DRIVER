import React from 'react';
import { registerRootComponent } from 'expo';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  return <AppNavigator />;
}

// This line registers the "main" component and fixes your error!
registerRootComponent(App);