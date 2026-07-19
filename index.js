if (typeof globalThis !== 'undefined' && !globalThis.S) {
  globalThis.S = new Proxy({}, {
    get: (target, prop) => {
      console.warn("[DEBUG ALERT] Missing property lookup intercepted: S." + String(prop));
      return () => ({}); 
    }
  });
}

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);