import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { DriverRegistrationData } from '../screens/DriverOnboarding';

interface Step2Props {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}

const Step2LicenseInfo: React.FC<Step2Props> = ({
  data,
  errors,
  updateField,
  updateErrors,
}) => {
  const [showLicenseClassPicker, setShowLicenseClassPicker] = useState(false);

  const licenseClasses = ['Class A', 'Class B', 'Class C', 'Class D', 'Class E'];

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

   if (!data?.licenseNumber?.trim()) {
      newErrors.licenseNumber = 'License number is required';
    } else if (!/^[A-Z0-9]{5,}$/.test(data.licenseNumber.toUpperCase())) {
      newErrors.licenseNumber = 'Please enter a valid license number';
    }

    if (!data?.licenseClass) {
      newErrors.licenseClass = 'License class is required';
    }

    if (!data.licenseIssueDate) {
      newErrors.licenseIssueDate = 'Issue date is required';
    }

    if (!data?.licenseExpiry) {
      newErrors.licenseExpiry = 'Expiration date is required';
    } else {
      const expiryDate = new Date(data.licenseExpiry);
      if (expiryDate < new Date()) {
        newErrors.licenseExpiry = 'License expiration date must be in the future';
      }
    }

    updateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  React.useEffect(() => {
    validateStep();
  }, [data.licenseNumber, data.licenseClass, data.licenseIssueDate, data.licenseExpiry]);

 const handleDatePickerOpen = (field: string) => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'date';
      input.value =
        (data as any)?.[field] ||
        (field === 'licenseIssueDate' ? '2023-01-15' : '2028-01-15');
      input.onchange = (e: any) => {
        if (e.target?.value) {
          updateField(field, e.target.value);
        }
      };
      if (typeof input.showPicker === 'function') {
        input.showPicker();
      } else {
        input.click();
      }
      return;
    }

    const defaultDate =
      field === 'licenseIssueDate'
        ? '2023-01-15'
        : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
            .toISOString()
            .split('T')[0];

    Alert.alert(
      `Select ${field === 'licenseIssueDate' ? 'Issue' : 'Expiration'} Date`,
      `Set date to ${defaultDate}?`,
      [
        {
          text: 'OK',
          onPress: () => updateField(field, defaultDate),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Professional & Licensing</Text>
      <Text style={styles.sectionDescription}>
        Provide your driver's license details
      </Text>

      {/* License Number */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Driver's License Number *</Text>
        <TextInput
          style={[styles.input, errors.licenseNumber && styles.inputError]}
          placeholder="Enter license number"
          placeholderTextColor="#999"
          value={data.licenseNumber}
          onChangeText={(text) => updateField('licenseNumber', text)}
          autoCapitalize="characters"
        />
        {errors.licenseNumber && (
          <Text style={styles.errorText}>{errors.licenseNumber}</Text>
        )}
      </View>

      {/* License Class */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>License Class *</Text>
        <TouchableOpacity
          style={[styles.selectButton, errors.licenseClass && styles.inputError]}
          onPress={() => setShowLicenseClassPicker(!showLicenseClassPicker)}
        >
          <Text style={data.licenseClass ? styles.selectButtonText : styles.selectButtonPlaceholder}>
            {data.licenseClass || 'Select license class'}
          </Text>
          <Text style={styles.selectButtonArrow}>▼</Text>
        </TouchableOpacity>
        {showLicenseClassPicker && (
          <View style={styles.pickerContainer}>
            {licenseClasses.map((license) => (
              <TouchableOpacity
                key={license}
                style={styles.pickerOption}
                onPress={() => {
                  updateField('licenseClass', license);
                  setShowLicenseClassPicker(false);
                }}
              >
                <Text
                  style={[
                    styles.pickerOptionText,
                    data.licenseClass === license && styles.pickerOptionSelected,
                  ]}
                >
                  {license}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {errors.licenseClass && (
          <Text style={styles.errorText}>{errors.licenseClass}</Text>
        )}
      </View>

      {/* License Issue Date */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Issue Date *</Text>
        <TouchableOpacity
          style={[styles.dateButton, errors.licenseIssueDate && styles.inputError]}
          onPress={() => handleDatePickerOpen('licenseIssueDate')}
        >
          <Text style={data.licenseIssueDate ? styles.dateButtonText : styles.dateButtonPlaceholder}>
            {data.licenseIssueDate ? new Date(data.licenseIssueDate).toLocaleDateString() : 'Select issue date'}
          </Text>
          <Text style={styles.dateIcon}>📅</Text>
        </TouchableOpacity>
        {errors.licenseIssueDate && (
          <Text style={styles.errorText}>{errors.licenseIssueDate}</Text>
        )}
      </View>

      {/* License Expiration Date */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Expiration Date *</Text>
        <TouchableOpacity
          style={[styles.dateButton, errors.licenseExpiry && styles.inputError]}
          onPress={() => handleDatePickerOpen('licenseExpiry')}
        >
          <Text style={data.licenseExpiry ? styles.dateButtonText : styles.dateButtonPlaceholder}>
            {data.licenseExpiry ? new Date(data.licenseExpiry).toLocaleDateString() : 'Select expiration date'}
          </Text>
          <Text style={styles.dateIcon}>📅</Text>
        </TouchableOpacity>
        {errors.licenseExpiry && (
          <Text style={styles.errorText}>{errors.licenseExpiry}</Text>
        )}
      </View>

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <Text style={styles.infoText}>
          Your license information is verified against official records. Please ensure all details are accurate.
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
  selectButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  selectButtonPlaceholder: {
    fontSize: 14,
    color: '#999',
  },
  selectButtonArrow: {
    fontSize: 12,
    color: '#667eea',
  },
  pickerContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 10,
    marginTop: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  pickerOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  pickerOptionText: {
    fontSize: 14,
    color: '#333',
  },
  pickerOptionSelected: {
    color: '#667eea',
    fontWeight: '600',
  },
  dateButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dateButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  dateButtonPlaceholder: {
    fontSize: 14,
    color: '#999',
  },
  dateIcon: {
    fontSize: 18,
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

export default Step2LicenseInfo;
