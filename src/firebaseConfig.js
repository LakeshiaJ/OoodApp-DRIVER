import { Platform } from "react-native";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Replace these values with your actual Firebase project keys if you already have them
const firebaseConfig = {
  apiKey: "AIzaSyDUpjw94W4VcbRllIUwF6wkzuMZnf7yARI",
  authDomain: "ood-drivers-app.firebaseapp.com",
  databaseURL: "https://ood-drivers-app-default-rtdb.firebaseio.com",
  projectId: "ood-drivers-app",
  storageBucket: "ood-drivers-app.firebasestorage.app",
  messagingSenderId: "465454922226",
  appId: "1:465454922226:web:6299ff77d3640efd97136b",
  measurementId: "G-W7HTS9N06E"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
let auth;

if (Platform.OS === "web") {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    if (error.code === "auth/already-initialized") {
      auth = getAuth(app);
    } else {
      throw error;
    }
  }
}

export { app, db, auth };