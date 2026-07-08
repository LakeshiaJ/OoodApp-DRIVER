/**
 * QUICK START INTEGRATION GUIDE
 * =============================
 * 
 * This file shows you exactly how to integrate the Driver Onboarding
 * system into your existing React Native app.
 */

// ============================================================================
// STEP 1: Import the Component
// ============================================================================

import React from 'react';
import { View, SafeAreaView } from 'react-native';
import DriverOnboarding, { DriverRegistrationData } from './DriverOnboarding';

// ============================================================================
// STEP 2: Create Your Integration Component
// ============================================================================

export function DriverSignupFlow() {
  /**
   * This function is called when the user completes all 5 steps
   * and submits their registration.
   */
  const handleRegistrationComplete = async (data: DriverRegistrationData) => {
    console.log('=== REGISTRATION PAYLOAD ===');
    console.log(JSON.stringify(data, null, 2));
    console.log('============================');

    // TODO: Uncomment this to implement actual backend integration
    // await submitDriverRegistration(data);
  };

  /**
   * This function is called if the user clicks Cancel
   */
  const handleCancel = () => {
    console.log('User cancelled registration');
    // TODO: Navigate back or close the flow
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <DriverOnboarding
        onRegistrationComplete={handleRegistrationComplete}
        onCancel={handleCancel}
      />
    </SafeAreaView>
  );
}

// ============================================================================
// STEP 3: Backend Integration (Optional)
// ============================================================================

/**
 * Uncomment and implement this function to submit data to your backend
 */
async function submitDriverRegistration(data: DriverRegistrationData) {
  const apiEndpoint = 'https://your-api.com/api/driver/register';
  const authToken = 'your-auth-token-here';

  try {
    console.log('Submitting registration to backend...');

    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify(data),
    });

    // Handle the response
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    const result = await response.json();
    console.log('Registration successful:', result);

    // Show success message to user
    // Alert.alert('Success', 'Your registration has been submitted!');

    return result;
  } catch (error) {
    console.error('Registration error:', error);
    // Show error message to user
    // Alert.alert('Error', 'Failed to submit registration');
    throw error;
  }
}

// ============================================================================
// STEP 4: Data Validation Reference
// ============================================================================

/**
 * Reference for the complete data structure you'll receive
 */
const exampleCompletedData: DriverRegistrationData = {
  // Personal Information (Step 1)
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phoneNumber: '+1-555-123-4567',
  dateOfBirth: '1990-05-15',

  // License Information (Step 2)
  licenseNumber: 'DL123456',
  licenseExpiry: '2028-12-31',
  licenseClass: 'Class B',
  licenseIssueDate: '2023-01-15',

  // Vehicle Information (Step 3)
  vehicleType: 'premium', // or 'economy', 'delivery_van'
  vehicleRegistration: 'ABC1234',
  vehicleInsuranceNumber: 'INS-789456',
  vehicleManufacturer: 'BMW',
  vehicleModel: '3 Series',
  vehicleYear: '2022',

  // Address & Background (Step 4)
  streetAddress: '123 Main Street',
  city: 'New York',
  state: 'NY',
  zipCode: '10001',
  yearsOfExperience: '5',
  employmentHistory: 'Worked as professional driver for 5 years...',
  backgroundCheckConsent: true,

  // Payment & Payout (Step 5)
  bankName: 'Chase Bank',
  accountRoutingNumber: '123456789',
  accountNumber: '9876543210',

  // Optional fields
  documentUploadUrl: 'https://storage.example.com/insurance.pdf',
  profilePhotoUrl: 'https://storage.example.com/profile.jpg',
};

// ============================================================================
// STEP 5: Form Validation Reference
// ============================================================================

/**
 * These are the validation rules applied automatically by each step
 */
const validationRules = {
  step1: {
    firstName: { required: true, minLength: 2 },
    lastName: { required: true, minLength: 2 },
    email: { required: true, pattern: 'email' },
    phoneNumber: { required: true, minDigits: 10 },
    profilePhoto: { required: true },
  },
  step2: {
    licenseNumber: { required: true, minLength: 5, pattern: 'alphanumeric' },
    licenseClass: { required: true },
    licenseIssueDate: { required: true },
    licenseExpiry: { required: true, futureDate: true },
  },
  step3: {
    vehicleManufacturer: { required: true },
    vehicleModel: { required: true },
    vehicleYear: { required: true, pattern: 'year', min: 1900 },
    vehicleRegistration: { required: true, pattern: '/^[A-Z0-9]{3,8}$/' },
    vehicleType: { required: true, enum: ['economy', 'premium', 'delivery_van'] },
  },
  step4: {
    streetAddress: { required: true },
    city: { required: true },
    state: { required: true },
    zipCode: { required: true, pattern: '/^\\d{5}(-\\d{4})?$/' },
    yearsOfExperience: { required: true },
    backgroundCheckConsent: { required: true, mustBeTrue: true },
  },
  step5: {
    bankName: { required: true },
    accountNumber: { required: true, pattern: '/^\\d{8,17}$/' },
  },
};

// ============================================================================
// STEP 6: Usage Examples
// ============================================================================

/**
 * Example 1: Basic Usage
 */
function BasicExample() {
  return <DriverSignupFlow />;
}

/**
 * Example 2: With Navigation Integration
 */
function NavigationExample() {
  // Using React Navigation
  const navigation = undefined; // Your navigation prop

  const handleRegistrationComplete = (data: DriverRegistrationData) => {
    console.log('Registration completed:', data);
    // Navigate to success screen or dashboard
    // navigation.navigate('DriverDashboard', { driverId: data.id });
  };

  const handleCancel = () => {
    // Go back to previous screen
    // navigation.goBack();
  };

  return (
    <DriverOnboarding
      onRegistrationComplete={handleRegistrationComplete}
      onCancel={handleCancel}
    />
  );
}

/**
 * Example 3: Error Handling
 */
async function ErrorHandlingExample(data: DriverRegistrationData) {
  try {
    const response = await fetch('https://your-api.com/driver/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.status === 201) {
      console.log('Success:', result);
      // Handle success
    } else if (response.status === 400) {
      console.error('Validation error:', result.errors);
      // Show validation errors to user
    } else if (response.status === 401) {
      console.error('Unauthorized - token expired');
      // Refresh token or prompt login
    } else if (response.status === 409) {
      console.error('Conflict - driver already registered');
      // Show duplicate registration message
    } else {
      console.error('Server error:', result.message);
      // Show generic error
    }
  } catch (error) {
    console.error('Network error:', error);
    // Handle network failure (retry, offline mode, etc)
  }
}

// ============================================================================
// STEP 7: Common Customizations
// ============================================================================

/**
 * How to change the gradient colors
 */
function CustomizationExample() {
  // Edit DriverOnboarding.tsx, find the LinearGradient component
  // Change colors prop:
  // From: colors={['#667eea', '#764ba2']}
  // To:   colors={['#ff6b6b', '#feca57']} // Red to yellow
  // Or:   colors={['#00d2d3', '#53a5ff']} // Cyan to blue
  // Or:   colors={['#667eea', '#764ba2']} // Purple (default)

  return null;
}

/**
 * How to add custom validation
 */
function CustomValidationExample() {
  // In each step component (e.g., Step1PersonalInfo.tsx)
  // Modify the validateStep() function:

  const exampleValidation = () => {
    const newErrors: { [key: string]: string } = {};

    // Add custom validation logic
    if (true) { // your_condition
      newErrors.customField = 'Error message';
    }

    return Object.keys(newErrors).length === 0;
  };
}

/**
 * How to add a new field to a step
 */
function AddNewFieldExample() {
  // 1. Add field to DriverRegistrationData interface in DriverOnboarding.tsx
  // 2. Add field to initialState in DriverOnboarding.tsx
  // 3. Add form input in the relevant step component
  // 4. Add validation logic in that step's validateStep() function

  const steps = `
    // Example: Add dateOfBirth to Step 1
    
    // 1. Interface (DriverOnboarding.tsx):
    interface DriverRegistrationData {
      dateOfBirth: string;
      // ... other fields
    }

    // 2. Initial State (DriverOnboarding.tsx):
    const initialState: RegistrationState = {
      data: {
        dateOfBirth: '',
        // ... other fields
      },
      // ...
    }

    // 3. Form Input (Step1PersonalInfo.tsx):
    <View style={styles.formGroup}>
      <Text style={styles.label}>Date of Birth *</Text>
      <TextInput
        value={data.dateOfBirth}
        onChangeText={(text) => updateField('dateOfBirth', text)}
        // ... other props
      />
    </View>

    // 4. Validation (Step1PersonalInfo.tsx - validateStep):
    if (!data.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
  `;
}

// ============================================================================
// STEP 8: Testing Checklist
// ============================================================================

const testingChecklist = `
FORM VALIDATION TESTS:
☐ All required fields show error when empty
☐ Email validation works
☐ Phone number validation works
☐ ZIP code validation works
☐ Account number validation works
☐ License expiry cannot be in past
☐ Vehicle year cannot be in future

NAVIGATION TESTS:
☐ Can move forward through all 5 steps
☐ Can go back to previous steps
☐ Cancel button works at any step
☐ Progress bar updates correctly
☐ Step indicators show completion

UI/UX TESTS:
☐ Gradient background displays correctly
☐ Form inputs are visible and editable
☐ Error messages display in red
☐ Info boxes show helpful information
☐ Buttons are clickable and responsive
☐ Keyboard doesn't cover input fields

DATA TESTS:
☐ All data is captured correctly
☐ Data persists when navigating between steps
☐ JSON payload logs to console on submit
☐ All fields appear in final data object

BACKEND INTEGRATION TESTS:
☐ POST request sends correct data
☐ Success response is handled
☐ Error responses are handled
☐ Network errors are handled
☐ Auth tokens are included in header
`;

// ============================================================================
// STEP 9: Debugging Tips
// ============================================================================

const debuggingTips = `
DEBUGGING:

1. Check Redux/Context Debugger:
   console.log('Current state:', state);

2. Log field updates:
   updateField = (field, value) => {
     console.log('Updated field:', field, '=', value);
     // ... rest of code
   }

3. Log validation errors:
   updateErrors = (errors) => {
     console.error('Validation errors:', errors);
     // ... rest of code
   }

4. Check JSON payload:
   Open browser console, look for "DRIVER REGISTRATION PAYLOAD"
   section when user submits on Step 5

5. Test with sample data:
   Copy exampleCompletedData and fill form with it

6. Network debugging:
   Use React Native Debugger or Chrome DevTools
   Monitor Network tab for API requests

7. Common issues:
   - Form validation not showing: Check updateErrors() is called
   - Data not persisting: Check action type in reducer
   - Gradient not showing: Install expo-linear-gradient
   - Keyboard covering fields: Check KeyboardAvoidingView prop
`;

// ============================================================================
// Export everything for use
// ============================================================================

export {
  exampleCompletedData,
  validationRules,
  submitDriverRegistration,
  BasicExample,
  NavigationExample,
  ErrorHandlingExample,
};
