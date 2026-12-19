import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { DriverRegistrationData } from '../DriverOnboarding';

interface Step4Props {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}

const Step4AddressBackground: React.FC<Step4Props> = ({
  data,
  errors,
  updateField,
  updateErrors,
}) => {
  const [insuranceDocUrl, setInsuranceDocUrl] = useState<string | null>(null);
  const [registrationDocUrl, setRegistrationDocUrl] = useState<string | null>(null);

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

    if (!data.streetAddress.trim()) {
      newErrors.streetAddress = 'Street address is required';
    }

    if (!data.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!data.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!data.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(data.zipCode)) {
      newErrors.zipCode = 'Please enter a valid ZIP code';
    }

    if (!data.yearsOfExperience) {
      newErrors.yearsOfExperience = 'Years of experience is required';
    }

    if (!data.backgroundCheckConsent) {
      newErrors.backgroundCheck = 'You must consent to background check';
    }

    updateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  React.useEffect(() => {
    validateStep();
  }, [
    data.streetAddress,
    data.city,
    data.state,
    data.zipCode,
    data.yearsOfExperience,
    data.backgroundCheckConsent,
  ]);

  const handleInsuranceUpload = () => {
    Alert.alert(
      'Upload Insurance Policy',
      'Choose how to upload your insurance document',
      [
        {
          text: 'Take Photo',
          onPress: () => {
            setInsuranceDocUrl('https://via.placeholder.com/400?text=Insurance+Policy');
            updateField('documentUploadUrl', 'https://via.placeholder.com/400?text=Insurance+Policy');
          },
        },
        {
          text: 'Choose from Gallery',
          onPress: () => {
            setInsuranceDocUrl('https://via.placeholder.com/400?text=Insurance+Doc');
            updateField('documentUploadUrl', 'https://via.placeholder.com/400?text=Insurance+Doc');
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleRegistrationUpload = () => {
    Alert.alert(
      'Upload Vehicle Registration',
      'Choose how to upload your registration logbook',
      [
        {
          text: 'Take Photo',
          onPress: () => {
            setRegistrationDocUrl('https://via.placeholder.com/400?text=Registration');
            updateField('documentUploadUrl', 'https://via.placeholder.com/400?text=Registration');
          },
        },
        {
          text: 'Choose from Gallery',
          onPress: () => {
            setRegistrationDocUrl('https://via.placeholder.com/400?text=Reg+Doc');
            updateField('documentUploadUrl', 'https://via.placeholder.com/400?text=Reg+Doc');
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Safety & Compliance</Text>
      <Text style={styles.sectionDescription}>
        Address information and required documents
      </Text>

      {/* Street Address */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Street Address *</Text>
        <TextInput
          style={[styles.input, errors.streetAddress && styles.inputError]}
          placeholder="123 Main Street"
          placeholderTextColor="#999"
          value={data.streetAddress}
          onChangeText={(text) => updateField('streetAddress', text)}
        />
        {errors.streetAddress && (
          <Text style={styles.errorText}>{errors.streetAddress}</Text>
        )}
      </View>

      {/* City */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>City *</Text>
        <TextInput
          style={[styles.input, errors.city && styles.inputError]}
          placeholder="New York"
          placeholderTextColor="#999"
          value={data.city}
          onChangeText={(text) => updateField('city', text)}
        />
        {errors.city && (
          <Text style={styles.errorText}>{errors.city}</Text>
        )}
      </View>

      {/* State and ZIP */}
      <View style={styles.row}>
        <View style={[styles.formGroup, styles.flex1]}>
          <Text style={styles.label}>State *</Text>
          <TextInput
            style={[styles.input, errors.state && styles.inputError]}
            placeholder="NY"
            placeholderTextColor="#999"
            value={data.state}
            onChangeText={(text) => updateField('state', text)}
            maxLength={2}
            autoCapitalize="characters"
          />
          {errors.state && (
            <Text style={styles.errorText}>{errors.state}</Text>
          )}
        </View>

        <View style={[styles.formGroup, styles.flex1]}>
          <Text style={styles.label}>ZIP Code *</Text>
          <TextInput
            style={[styles.input, errors.zipCode && styles.inputError]}
            placeholder="10001"
            placeholderTextColor="#999"
            keyboardType="number-pad"
            value={data.zipCode}
            onChangeText={(text) => updateField('zipCode', text)}
          />
          {errors.zipCode && (
            <Text style={styles.errorText}>{errors.zipCode}</Text>
          )}
        </View>
      </View>

      {/* Years of Experience */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Years of Driving Experience *</Text>
        <TextInput
          style={[styles.input, errors.yearsOfExperience && styles.inputError]}
          placeholder="e.g., 5"
          placeholderTextColor="#999"
          keyboardType="number-pad"
          value={data.yearsOfExperience}
          onChangeText={(text) => updateField('yearsOfExperience', text)}
        />
        {errors.yearsOfExperience && (
          <Text style={styles.errorText}>{errors.yearsOfExperience}</Text>
        )}
      </View>

      {/* Employment History */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Employment History</Text>
        <TextInput
          style={[styles.input, { minHeight: 100, textAlignVertical: 'top' }]}
          placeholder="Brief description of your driving background"
          placeholderTextColor="#999"
          value={data.employmentHistory}
          onChangeText={(text) => updateField('employmentHistory', text)}
          multiline={true}
          numberOfLines={4}
        />
      </View>

      {/* Insurance Policy Upload */}
      <View style={styles.documentSection}>
        <Text style={styles.documentTitle}>📋 Insurance Policy</Text>
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleInsuranceUpload}
        >
          <Text style={styles.uploadIcon}>📄</Text>
          <View style={styles.uploadContent}>
            <Text style={styles.uploadText}>
              {insuranceDocUrl ? 'Replace Document' : 'Upload Insurance Policy'}
            </Text>
            <Text style={styles.uploadSubtext}>
              {insuranceDocUrl ? '✓ Document uploaded' : 'PNG, JPG or PDF (Max 5MB)'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Vehicle Registration Upload */}
      <View style={styles.documentSection}>
        <Text style={styles.documentTitle}>📋 Vehicle Registration Logbook</Text>
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleRegistrationUpload}
        >
          <Text style={styles.uploadIcon}>📄</Text>
          <View style={styles.uploadContent}>
            <Text style={styles.uploadText}>
              {registrationDocUrl ? 'Replace Document' : 'Upload Registration Logbook'}
            </Text>
            <Text style={styles.uploadSubtext}>
              {registrationDocUrl ? '✓ Document uploaded' : 'PNG, JPG or PDF (Max 5MB)'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Background Check Authorization */}
      <View style={styles.consentBox}>
        <View style={styles.consentContent}>
          <Text style={styles.consentLabel}>Background Check Authorization</Text>
          <Text style={styles.consentDescription}>
            I authorize the company to conduct a background check including criminal history and driving record verification.
          </Text>
        </View>
        <Switch
          value={data.backgroundCheckConsent}
          onValueChange={(value) => updateField('backgroundCheckConsent', value)}
          trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#667eea' }}
          thumbColor="#fff"
        />
      </View>
      {errors.backgroundCheck && (
        <Text style={styles.errorText}>{errors.backgroundCheck}</Text>
      )}

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <Text style={styles.infoText}>
          All documents will be securely stored and verified. Background checks typically complete within 24-48 hours.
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
  formGroup: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  flex1: {
    flex: 1,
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
  documentSection: {
    marginBottom: 20,
  },
  documentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  uploadButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.4)',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  uploadContent: {
    flex: 1,
  },
  uploadText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  uploadSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  consentBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  consentContent: {
    flex: 1,
    marginRight: 12,
  },
  consentLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  consentDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 16,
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

export default Step4AddressBackground;
