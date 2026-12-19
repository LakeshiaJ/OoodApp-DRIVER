import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { DriverRegistrationData } from '../screens/DriverOnboarding';

interface Step3Props {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}

const Step3VehicleInfo: React.FC<Step3Props> = ({
  data,
  errors,
  updateField,
  updateErrors,
}) => {
  const [showVehicleTypePicker, setShowVehicleTypePicker] = useState(false);

  const vehicleTypes = [
    { label: 'Economy', value: 'economy', icon: '🚗' },
    { label: 'Premium', value: 'premium', icon: '🚙' },
    { label: 'Delivery Van', value: 'delivery_van', icon: '🚐' },
  ];

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

  if (!data?.vehicleManufacturer?.trim()) {
      newErrors.vehicleManufacturer = 'Vehicle make is required';
    }

    if (!data?.vehicleModel?.trim()) {
      newErrors.vehicleModel = 'Vehicle model is required';
    }

    if (!data?.vehicleYear?.trim()) {
      newErrors.vehicleYear = 'Vehicle year is required';
    } else if (!/^\d{4}$/.test(data.vehicleYear)) {
      newErrors.vehicleYear = 'Please enter a valid year (YYYY)';
    } else if (parseInt(data.vehicleYear) > new Date().getFullYear()) {
      newErrors.vehicleYear = 'Vehicle year cannot be in the future';
    } else if (parseInt(data.vehicleYear) < 1900) {
      newErrors.vehicleYear = 'Please enter a valid vehicle year';
    }

    if (!data?.vehicleType) {
      newErrors.vehicleType = 'Vehicle type is required';
    }

    if (!data?.vehicleRegistration?.trim()) {
      newErrors.vehicleRegistration = 'License plate number is required';
    } else if (!/^[A-Z0-9]{3,8}$/.test(data.vehicleRegistration.toUpperCase())) {
      newErrors.vehicleRegistration = 'Please enter a valid license plate';
    }

    updateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  React.useEffect(() => {
    validateStep();
  }, [
    data.vehicleManufacturer,
    data.vehicleModel,
    data.vehicleYear,
    data.vehicleType,
    data.vehicleRegistration,
  ]);

  const currentVehicleType = vehicleTypes.find(
    (v) => v.value === data.vehicleType
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Vehicle Information</Text>
      <Text style={styles.sectionDescription}>
        Tell us about your vehicle
      </Text>

      {/* Vehicle Make */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Vehicle Make *</Text>
        <TextInput
          style={[styles.input, errors.vehicleManufacturer && styles.inputError]}
          placeholder="e.g., Toyota, Honda, Ford"
          placeholderTextColor="#999"
          value={data.vehicleManufacturer}
          onChangeText={(text) => updateField('vehicleManufacturer', text)}
        />
        {errors.vehicleManufacturer && (
          <Text style={styles.errorText}>{errors.vehicleManufacturer}</Text>
        )}
      </View>

      {/* Vehicle Model */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Vehicle Model *</Text>
        <TextInput
          style={[styles.input, errors.vehicleModel && styles.inputError]}
          placeholder="e.g., Camry, Civic, F-150"
          placeholderTextColor="#999"
          value={data.vehicleModel}
          onChangeText={(text) => updateField('vehicleModel', text)}
        />
        {errors.vehicleModel && (
          <Text style={styles.errorText}>{errors.vehicleModel}</Text>
        )}
      </View>

      {/* Vehicle Year */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Vehicle Year *</Text>
        <TextInput
          style={[styles.input, errors.vehicleYear && styles.inputError]}
          placeholder="YYYY"
          placeholderTextColor="#999"
          keyboardType="number-pad"
          value={data.vehicleYear}
          onChangeText={(text) => updateField('vehicleYear', text)}
          maxLength={4}
        />
        {errors.vehicleYear && (
          <Text style={styles.errorText}>{errors.vehicleYear}</Text>
        )}
      </View>

      {/* Vehicle Color */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Vehicle Color</Text>
        <TextInput
          style={[styles.input, errors.vehicleType && styles.inputError]}
          placeholder="e.g., Black, White, Red"
          placeholderTextColor="#999"
          value={data.vehicleType || ''}
          onChangeText={(text) => updateField('vehicleColor', text)}
        />
      </View>

      {/* License Plate Number */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>License Plate Number *</Text>
        <TextInput
          style={[styles.input, errors.vehicleRegistration && styles.inputError]}
          placeholder="e.g., ABC1234"
          placeholderTextColor="#999"
          value={data.vehicleRegistration}
          onChangeText={(text) => updateField('vehicleRegistration', text)}
          autoCapitalize="characters"
        />
        {errors.vehicleRegistration && (
          <Text style={styles.errorText}>{errors.vehicleRegistration}</Text>
        )}
      </View>

      {/* Vehicle Type Selection */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Vehicle Type *</Text>
        <TouchableOpacity
          style={[styles.selectButton, errors.vehicleType && styles.inputError]}
          onPress={() => setShowVehicleTypePicker(!showVehicleTypePicker)}
        >
          <Text style={styles.selectButtonText}>
            {currentVehicleType ? `${currentVehicleType.icon} ${currentVehicleType.label}` : 'Select vehicle type'}
          </Text>
          <Text style={styles.selectButtonArrow}>▼</Text>
        </TouchableOpacity>
        {showVehicleTypePicker && (
          <View style={styles.pickerContainer}>
            {vehicleTypes.map((type) => (
              <TouchableOpacity
                key={type.value}
                style={styles.pickerOption}
                onPress={() => {
                  updateField('vehicleType', type.value);
                  setShowVehicleTypePicker(false);
                }}
              >
                <Text
                  style={[
                    styles.pickerOptionText,
                    data.vehicleType === type.value && styles.pickerOptionSelected,
                  ]}
                >
                  {type.icon} {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {errors.vehicleType && (
          <Text style={styles.errorText}>{errors.vehicleType}</Text>
        )}
      </View>

      {/* Vehicle Type Cards (Alternative UI) */}
      <View style={styles.vehicleTypeCardsContainer}>
        {vehicleTypes.map((type) => (
          <TouchableOpacity
            key={type.value}
            style={[
              styles.vehicleTypeCard,
              data.vehicleType === type.value && styles.vehicleTypeCardSelected,
            ]}
            onPress={() => updateField('vehicleType', type.value)}
          >
            <Text style={styles.vehicleTypeCardIcon}>{type.icon}</Text>
            <Text style={styles.vehicleTypeCardLabel}>{type.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <Text style={styles.infoText}>
          Vehicle information must match your registration documents. Your vehicle will be verified before approval.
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
  vehicleTypeCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
    gap: 12,
  },
  vehicleTypeCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  vehicleTypeCardSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderColor: '#fff',
  },
  vehicleTypeCardIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  vehicleTypeCardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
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

export default Step3VehicleInfo;
