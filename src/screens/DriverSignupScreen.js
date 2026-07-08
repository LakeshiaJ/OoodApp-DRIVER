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
import firestore from '@react-native-firebase/firestore';

export function validateDriverSignup({ fullName, phoneNumber, vehicleType, licensePlate }) {
  const trimmedName = fullName?.trim() || '';
  const trimmedPhone = phoneNumber?.trim() || '';
  const trimmedVehicle = vehicleType?.trim() || '';
  const trimmedPlate = licensePlate?.trim() || '';

  if (!trimmedName || !trimmedPhone || !trimmedVehicle || !trimmedPlate) {
    return { isValid: false, error: 'Please fill in all required fields.' };
  }

  const phonePattern = /^\+?[1-9]\d{7,14}$/;
  if (!phonePattern.test(trimmedPhone)) {
    return { isValid: false, error: 'Please enter a valid phone number.' };
  }

  return { isValid: true, error: '' };
}

export default function DriverSignupScreen({ onBackToLogin }) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const validation = validateDriverSignup({
      fullName,
      phoneNumber,
      vehicleType,
      licensePlate,
    });

    if (!validation.isValid) {
      Alert.alert('Validation Error', validation.error);
      return;
    }

    try {
      setIsSubmitting(true);
      await firestore().collection('drivers').add({
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        vehicleType: vehicleType.trim(),
        licensePlate: licensePlate.trim(),
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('Success', 'Driver registration saved successfully.');
      setFullName('');
      setPhoneNumber('');
      setVehicleType('');
      setLicensePlate('');
      if (onBackToLogin) {
        onBackToLogin();
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to save driver registration.');
      console.error('Driver registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.heroSection}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>OD</Text>
        </View>
        <Text style={styles.title}>Create Driver Account</Text>
        <Text style={styles.subtitle}>
          Register your details to start accepting rides.
        </Text>
      </View>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Full name"
          placeholderTextColor="#94a3b8"
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone number"
          placeholderTextColor="#94a3b8"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />

        <TextInput
          style={styles.input}
          placeholder="Vehicle type"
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
          autoCapitalize="characters"
        />

        <TouchableOpacity
          style={[styles.primaryButton, isSubmitting && styles.primaryButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}>
          <Text style={styles.primaryButtonText}>
            {isSubmitting ? 'Saving...' : 'Create Account'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={onBackToLogin}>
          <Text style={styles.secondaryButtonText}>Back to login</Text>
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
