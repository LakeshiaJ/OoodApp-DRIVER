import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
// @ts-ignore - expo-image-picker must be installed in the project dependencies.
import * as ImagePicker from 'expo-image-picker';
import { DriverRegistrationData } from '../screens/DriverOnboarding';

interface Step1Props {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}

const Step1PersonalInfo: React.FC<Step1Props> = ({
  data,
  errors,
  updateField,
  updateErrors,
}) => {
  const [profilePhotoUri, setProfilePhotoUri] = useState<string | null>(
    data.profilePhotoUrl || null
  );

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

   if (!data?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!data?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!data?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email';
    }
   if (!data?.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\+?\d{9,15}$/.test(data.phoneNumber.replace(/[\s-]/g, ''))) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }
    if (!profilePhotoUri) {
      newErrors.profilePhoto = 'Profile photo is required';
    }
    updateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  React.useEffect(() => {
    validateStep();
  }, [data.firstName, data.lastName, data.email, data.phoneNumber, profilePhotoUri]);
const handlePickProfilePhoto = async () => {
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Please allow photo library access to upload a profile photo.');
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        setProfilePhotoUri(uri);
        updateField('profilePhotoUrl', uri);
      }
    } catch (error) {
      console.error('Error picking profile photo:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Personal Information</Text>
      <Text style={styles.sectionDescription}>
        Let's start with your basic information
      </Text>

      {/* Profile Photo Upload */}
      <View style={styles.photoSection}>
        <TouchableOpacity
          style={styles.photoPlaceholder}
          onPress={handlePickProfilePhoto}
        >
          {profilePhotoUri ? (
            <Image
              source={{ uri: profilePhotoUri }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.photoPlaceholderContent}>
              <Text style={styles.photoIcon}>📷</Text>
              <Text style={styles.photoText}>Add Profile Photo</Text>
              <Text style={styles.photoSubtext}>Click to upload</Text>
            </View>
          )}
        </TouchableOpacity>
        {errors.profilePhoto && (
          <Text style={styles.errorText}>{errors.profilePhoto}</Text>
        )}
      </View>

      {/* Full Legal Name */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>First Name *</Text>
        <TextInput
          style={[styles.input, errors.firstName && styles.inputError]}
          placeholder="Enter your first name"
          placeholderTextColor="#999"
          value={data.firstName}
          onChangeText={(text) => updateField('firstName', text)}
        />
        {errors.firstName && (
          <Text style={styles.errorText}>{errors.firstName}</Text>
        )}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Last Name *</Text>
        <TextInput
          style={[styles.input, errors.lastName && styles.inputError]}
          placeholder="Enter your last name"
          placeholderTextColor="#999"
          value={data.lastName}
          onChangeText={(text) => updateField('lastName', text)}
        />
        {errors.lastName && (
          <Text style={styles.errorText}>{errors.lastName}</Text>
        )}
      </View>

      {/* Email Address */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Email Address *</Text>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="your.email@example.com"
          placeholderTextColor="#999"
          keyboardType="email-address"
          value={data.email}
          onChangeText={(text) => updateField('email', text)}
          autoCapitalize="none"
        />
        {errors.email && (
          <Text style={styles.errorText}>{errors.email}</Text>
        )}
      </View>

      {/* Phone Number */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Phone Number *</Text>
        <TextInput
          style={[styles.input, errors.phoneNumber && styles.inputError]}
          placeholder="+1 (555) 000-0000"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={data.phoneNumber}
          onChangeText={(text) => updateField('phoneNumber', text)}
        />
        {errors.phoneNumber && (
          <Text style={styles.errorText}>{errors.phoneNumber}</Text>
        )}
      </View>

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <Text style={styles.infoText}>
          Your personal information is secure and encrypted. We use this to verify your identity and contact you about orders.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 24,
  },
  photoSection: {
    marginBottom: 24,
  },
  photoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  photoPlaceholderContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  photoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  photoSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
  },
  errorText: {
    fontSize: 12,
    color: '#ff6b6b',
    marginTop: 6,
    marginLeft: 4,
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    marginTop: 20,
  },
  infoIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
  },
});

export default Step1PersonalInfo;
