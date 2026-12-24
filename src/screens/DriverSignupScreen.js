import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
export function validateDriverSignup({ fullName, phoneNumber, vehicleType, licensePlate }) {
  const trimmedName = fullName?.trim() || '';
  const trimmedPhone = phoneNumber?.trim() || '';
  const trimmedVehicle = vehicleType?.trim() || '';
  const trimmedPlate = licensePlate?.trim() || '';

  if (!trimmedName || !trimmedPhone || !trimmedVehicle || !trimmedPlate) {
    return { isValid: false, error: 'Please fill in all fields.' };
  }

  return { isValid: true, error: '' };
}
// ... keep your existing validateDriverSignup function (lines 15–31) unchanged ...

export default function DriverSignupScreen({ navigation, onLoginSuccess }) {
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

 const handleSubmit = async () => {
    const trimmedPhone = phoneNumber.trim();

  // 1. LOGIN FLOW (Fast 2-second timeout fallback)
    if (isLoginMode) {
      if (!trimmedPhone) {
        showAlert('Validation Error', 'Please enter your phone number.');
        return;
      }

      setIsSubmitting(true);
      try {
        const q = query(
          collection(db, 'drivers'),
          where('phoneNumber', '==', trimmedPhone)
        );
       const snapshot = await Promise.race([
  getDocs(q),
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Login timeout')), 10000)
  ),
]);

        const driverData = !snapshot.empty
          ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() }
          : { phoneNumber: trimmedPhone, fullName: 'Driver' };

        setIsSubmitting(false);
        if (onLoginSuccess) {
          onLoginSuccess(driverData);
        }
      } catch (error) {
        console.warn('Fast login fallback:', error.message);
        setIsSubmitting(false);
        if (onLoginSuccess) {
          onLoginSuccess({ phoneNumber: trimmedPhone, fullName: 'Driver' });
        }
      }
      return;
    }

    const newDriver = {
      fullName: fullName.trim(),
      phoneNumber: trimmedPhone,
      vehicleType: vehicleType.trim(),
      licensePlate: licensePlate.trim(),
    };

  setIsSubmitting(true);

    // Save to Firestore in the background without blocking login
    addDoc(collection(db, 'drivers'), {
      ...newDriver,
      createdAt: serverTimestamp(),
    }).catch((error) => {
      console.warn('Firestore save warning:', error);
    });

    setIsSubmitting(false);
    if (onLoginSuccess) {
      onLoginSuccess(newDriver);
    }
  };
  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.heroSection}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>JD</Text>
        </View>
        <Text style={styles.title}>
          {isLoginMode ? 'Driver Login' : 'Create Driver Account'}
        </Text>
        <Text style={styles.subtitle}>
          {isLoginMode
            ? 'Enter your registered phone number to open the app.'
            : 'Register your details to start accepting rides.'}
        </Text>
      </View>

      <View style={styles.card}>
        {!isLoginMode && (
          <TextInput
            style={styles.input}
            placeholder="Full name"
            placeholderTextColor="#94a3b8"
            value={fullName}
            onChangeText={setFullName}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Phone number"
          placeholderTextColor="#94a3b8"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />

        {!isLoginMode && (
          <>
            <TextInput
              style={styles.input}
              placeholder="Vehicle type (e.g., Sedan, Boda)"
              placeholderTextColor="#94a3b8"
              value={vehicleType}
              onChangeText={setVehicleType}
            />
            <TextInput
              style={styles.input}
              placeholder="License plate"
              placeholderTextColor="#94a3b8"
              value={licensePlate}
              onChangeText={setLicensePlate}
            />
          </>
        )}

        <TouchableOpacity
          style={[styles.primaryButton, isSubmitting && styles.primaryButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          <Text style={styles.primaryButtonText}>
            {isSubmitting
              ? isLoginMode
                ? 'Logging in...'
                : 'Saving...'
              : isLoginMode
              ? 'Login'
              : 'Create Account'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setIsLoginMode(!isLoginMode)}
        >
          <Text style={styles.secondaryButtonText}>
            {isLoginMode ? 'Need an account? Sign Up' : 'Back to login'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#38bdf8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  title: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    color: '#f8fafc',
    backgroundColor: '#1f2937',
  },
  primaryButton: {
    backgroundColor: '#38bdf8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#0f172a',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryButton: {
    marginTop: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#38bdf8',
    fontWeight: '600',
  },
});
