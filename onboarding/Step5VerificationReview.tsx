import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { DriverRegistrationData } from '../DriverOnboarding';

interface Step5Props {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}

const Step5VerificationReview: React.FC<Step5Props> = ({
  data,
  errors,
  updateField,
  updateErrors,
}) => {
  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

    if (!data.bankName || data.bankName.trim() === '') {
      newErrors.bankName = 'Bank name is required';
    }

    if (!data.accountNumber || data.accountNumber.trim() === '') {
      newErrors.accountNumber = 'Account number is required';
    } else if (!/^\d{8,17}$/.test(data.accountNumber.replace(/\D/g, ''))) {
      newErrors.accountNumber = 'Please enter a valid account number';
    }

    updateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  React.useEffect(() => {
    validateStep();
  }, [data.bankName, data.accountNumber]);

  const handleSubmitRegistration = async () => {
    if (!validateStep()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    // Complete driver data object
    const completeDriverData: DriverRegistrationData = {
      ...data,
    };

    // Log the complete JSON payload to console
    const jsonPayload = JSON.stringify(completeDriverData, null, 2);
    console.log('=== DRIVER REGISTRATION PAYLOAD ===');
    console.log(jsonPayload);
    console.log('====================================');

    // Show alert with submission confirmation
    Alert.alert(
      'Registration Submitted',
      'Your driver registration has been submitted successfully.\n\nPayload logged to console for backend integration.',
      [
        {
          text: 'View Payload',
          onPress: () => {
            Alert.alert(
              'Complete Payload',
              jsonPayload.substring(0, 500) + '...\n\n(See console for full payload)',
              [{ text: 'OK', style: 'default' }],
              { cancelable: true }
            );
          },
        },
        { text: 'OK', style: 'cancel' },
      ]
    );

    // Here you would make the actual API POST request
    // Example:
    // try {
    //   const response = await fetch('https://your-backend.com/api/driver/register', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: jsonPayload,
    //   });
    //   const result = await response.json();
    //   if (response.ok) {
    //     Alert.alert('Success', 'Registration completed!');
    //   } else {
    //     Alert.alert('Error', result.message || 'Registration failed');
    //   }
    // } catch (error) {
    //   Alert.alert('Error', 'Failed to submit registration');
    // }
  };

  const ReviewSection: React.FC<{
    title: string;
    items: Array<{ label: string; value: string | boolean | undefined }>;
  }> = ({ title, items }) => (
    <View style={styles.reviewSection}>
      <Text style={styles.reviewTitle}>{title}</Text>
      {items.map((item, index) => (
        <View
          key={index}
          style={[
            styles.reviewItem,
            index === items.length - 1 && styles.reviewItemLast,
          ]}
        >
          <Text style={styles.reviewLabel}>{item.label}</Text>
          <Text style={styles.reviewValue}>
            {typeof item.value === 'boolean'
              ? item.value
                ? '✓ Yes'
                : '✗ No'
              : item.value || 'Not provided'}
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Verification & Review</Text>
      <Text style={styles.sectionDescription}>
        Please review all information before submission
      </Text>

      {/* Personal Information Review */}
      <ReviewSection
        title="👤 Personal Information"
        items={[
          { label: 'First Name', value: data.firstName },
          { label: 'Last Name', value: data.lastName },
          { label: 'Email', value: data.email },
          { label: 'Phone', value: data.phoneNumber },
        ]}
      />

      {/* License Information Review */}
      <ReviewSection
        title="🪪 License Information"
        items={[
          { label: 'License Number', value: data.licenseNumber },
          { label: 'License Class', value: data.licenseClass },
          { label: 'Issue Date', value: data.licenseIssueDate },
          { label: 'Expiration Date', value: data.licenseExpiry },
        ]}
      />

      {/* Vehicle Information Review */}
      <ReviewSection
        title="🚗 Vehicle Information"
        items={[
          { label: 'Make', value: data.vehicleManufacturer },
          { label: 'Model', value: data.vehicleModel },
          { label: 'Year', value: data.vehicleYear },
          { label: 'License Plate', value: data.vehicleRegistration },
          { label: 'Vehicle Type', value: data.vehicleType },
        ]}
      />

      {/* Address Information Review */}
      <ReviewSection
        title="📍 Address Information"
        items={[
          { label: 'Street', value: data.streetAddress },
          { label: 'City', value: data.city },
          { label: 'State', value: data.state },
          { label: 'ZIP Code', value: data.zipCode },
        ]}
      />

      {/* Experience Review */}
      <ReviewSection
        title="💼 Experience & Background"
        items={[
          { label: 'Years of Experience', value: data.yearsOfExperience },
          {
            label: 'Background Check Consent',
            value: data.backgroundCheckConsent,
          },
        ]}
      />

      {/* Payment & Payout Information */}
      <View style={styles.paymentSection}>
        <Text style={styles.reviewTitle}>💰 Payment & Payout Details</Text>
        <Text style={styles.paymentDescription}>
          For direct deposit transfer of earnings
        </Text>

        {/* Bank Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Bank Name *</Text>
          <TextInput
            style={[styles.input, errors.bankName && styles.inputError]}
            placeholder="Enter your bank name"
            placeholderTextColor="#999"
            value={data.bankName || ''}
            onChangeText={(text) => updateField('bankName', text)}
          />
          {errors.bankName && (
            <Text style={styles.errorText}>{errors.bankName}</Text>
          )}
        </View>

        {/* Account Routing Number */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Account Routing Number</Text>
          <TextInput
            style={[styles.input]}
            placeholder="Enter routing number (optional)"
            placeholderTextColor="#999"
            keyboardType="number-pad"
            value={data.accountRoutingNumber || ''}
            onChangeText={(text) => updateField('accountRoutingNumber', text)}
          />
        </View>

        {/* Account Number */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Account Number *</Text>
          <TextInput
            style={[styles.input, errors.accountNumber && styles.inputError]}
            placeholder="Enter your account number"
            placeholderTextColor="#999"
            keyboardType="number-pad"
            secureTextEntry
            value={data.accountNumber || ''}
            onChangeText={(text) => updateField('accountNumber', text)}
          />
          {errors.accountNumber && (
            <Text style={styles.errorText}>{errors.accountNumber}</Text>
          )}
        </View>
      </View>

      {/* Warning Box */}
      <View style={styles.warningBox}>
        <Text style={styles.warningIcon}>⚠️</Text>
        <Text style={styles.warningText}>
          By submitting this form, you certify that all information provided is accurate and truthful. False information may result in account termination.
        </Text>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={styles.submitButton}
        onPress={handleSubmitRegistration}
      >
        <Text style={styles.submitButtonText}>Submit Registration</Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

// TextInput component for Step 5
const TextInput: React.FC<any> = (props) => (
  <View>
    <RNTextInput {...props} />
  </View>
);

import { TextInput as RNTextInput } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 0,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  sectionDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  reviewSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  reviewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
  },
  reviewItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewItemLast: {
    borderBottomWidth: 0,
  },
  reviewLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
    flex: 1,
  },
  reviewValue: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'right',
    marginLeft: 12,
    flex: 1,
  },
  paymentSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  paymentDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#333',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
  },
  errorText: {
    fontSize: 11,
    color: '#ff6b6b',
    marginTop: 4,
    marginLeft: 4,
  },
  warningBox: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  warningIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 16,
  },
  submitButton: {
    marginHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#667eea',
  },
  bottomSpacer: {
    height: 40,
  },
});

export default Step5VerificationReview;
