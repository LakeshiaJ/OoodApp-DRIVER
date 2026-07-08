import React, { useState, useReducer } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Step1PersonalInfo from './onboarding/Step1PersonalInfo';
import Step2LicenseInfo from './onboarding/Step2LicenseInfo';
import Step3VehicleInfo from './onboarding/Step3VehicleInfo';
import Step4AddressBackground from './onboarding/Step4AddressBackground';
import Step5VerificationReview from './onboarding/Step5VerificationReview';

export interface DriverRegistrationData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;

  // License Information
  licenseNumber: string;
  licenseExpiry: string;
  licenseClass: string;
  licenseIssueDate: string;

  // Vehicle Information
  vehicleType: string;
  vehicleRegistration: string;
  vehicleInsuranceNumber: string;
  vehicleManufacturer: string;
  vehicleModel: string;
  vehicleYear: string;

  // Address & Background
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  yearsOfExperience: string;
  employmentHistory: string;
  backgroundCheckConsent: boolean;

  // Payment & Payout
  bankName?: string;
  accountRoutingNumber?: string;
  accountNumber?: string;

  // Status
  documentUploadUrl?: string;
  profilePhotoUrl?: string;
}

interface FormErrors {
  [key: string]: string;
}

interface RegistrationState {
  data: DriverRegistrationData;
  errors: FormErrors;
  isLoading: boolean;
}

type RegistrationAction =
  | { type: 'UPDATE_FIELD'; field: string; value: any }
  | { type: 'UPDATE_ERRORS'; errors: FormErrors }
  | { type: 'SET_LOADING'; isLoading: boolean }
  | { type: 'RESET_FORM' };

const initialState: RegistrationState = {
  data: {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    licenseNumber: '',
    licenseExpiry: '',
    licenseClass: '',
    licenseIssueDate: '',
    vehicleType: '',
    vehicleRegistration: '',
    vehicleInsuranceNumber: '',
    vehicleManufacturer: '',
    vehicleModel: '',
    vehicleYear: '',
    streetAddress: '',
    city: '',
    state: '',
    zipCode: '',
    yearsOfExperience: '',
    employmentHistory: '',
    backgroundCheckConsent: false,
  },
  errors: {},
  isLoading: false,
};

function registrationReducer(state: RegistrationState, action: RegistrationAction): RegistrationState {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        data: {
          ...state.data,
          [action.field]: action.value,
        },
      };
    case 'UPDATE_ERRORS':
      return {
        ...state,
        errors: action.errors,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.isLoading,
      };
    case 'RESET_FORM':
      return initialState;
    default:
      return state;
  }
}

interface DriverOnboardingProps {
  onRegistrationComplete?: (data: DriverRegistrationData) => void;
  onCancel?: () => void;
}

const DriverOnboarding: React.FC<DriverOnboardingProps> = ({
  onRegistrationComplete,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [state, dispatch] = useReducer(registrationReducer, initialState);

  const updateField = (field: string, value: any) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  };

  const updateErrors = (errors: FormErrors) => {
    dispatch({ type: 'UPDATE_ERRORS', errors });
  };

  const setLoading = (isLoading: boolean) => {
    dispatch({ type: 'SET_LOADING', isLoading });
  };

  const handleNextStep = async () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      // Scroll to top when moving to next step
      scrollViewRef?.scrollTo({ y: 0, animated: true });
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      scrollViewRef?.scrollTo({ y: 0, animated: true });
    }
  };

  const handleCompleteRegistration = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      onRegistrationComplete?.(state.data);
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  let scrollViewRef: ScrollView | null = null;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1PersonalInfo
            data={state.data}
            errors={state.errors}
            updateField={updateField}
            updateErrors={updateErrors}
          />
        );
      case 2:
        return (
          <Step2LicenseInfo
            data={state.data}
            errors={state.errors}
            updateField={updateField}
            updateErrors={updateErrors}
          />
        );
      case 3:
        return (
          <Step3VehicleInfo
            data={state.data}
            errors={state.errors}
            updateField={updateField}
            updateErrors={updateErrors}
          />
        );
      case 4:
        return (
          <Step4AddressBackground
            data={state.data}
            errors={state.errors}
            updateField={updateField}
            updateErrors={updateErrors}
          />
        );
      case 5:
        return (
          <Step5VerificationReview
            data={state.data}
            errors={state.errors}
            updateField={updateField}
            updateErrors={updateErrors}
          />
        );
      default:
        return null;
    }
  };

  const progressPercentage = (currentStep / 5) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <ScrollView
            ref={ref => (scrollViewRef = ref)}
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Driver Registration</Text>
              <Text style={styles.subtitle}>Step {currentStep} of 5</Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progressPercentage}%` },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>{Math.round(progressPercentage)}%</Text>
            </View>

            {/* Step Indicators */}
            <View style={styles.stepsIndicator}>
              {[1, 2, 3, 4, 5].map((step) => (
                <View key={step} style={styles.stepIndicatorContainer}>
                  <View
                    style={[
                      styles.stepDot,
                      {
                        backgroundColor:
                          step <= currentStep ? '#667eea' : '#e0e0e0',
                      },
                    ]}
                  >
                    {step < currentStep && (
                      <Text style={styles.stepCheckmark}>✓</Text>
                    )}
                    {step === currentStep && (
                      <Text style={styles.stepNumber}>{step}</Text>
                    )}
                    {step > currentStep && (
                      <Text style={styles.stepNumber}>{step}</Text>
                    )}
                  </View>
                  {step < 5 && (
                    <View
                      style={[
                        styles.stepLine,
                        {
                          backgroundColor:
                            step < currentStep ? '#667eea' : '#e0e0e0',
                        },
                      ]}
                    />
                  )}
                </View>
              ))}
            </View>

            {/* Form Content */}
            <View style={styles.formContainer}>
              {renderStep()}
            </View>
          </ScrollView>

          {/* Navigation Buttons */}
          <View style={styles.buttonContainer}>
            {currentStep > 1 && (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handlePreviousStep}
                disabled={state.isLoading}
              >
                <Text style={styles.secondaryButtonText}>Back</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[
                styles.primaryButton,
                currentStep === 1 && styles.fullWidthButton,
              ]}
              onPress={
                currentStep === 5
                  ? handleCompleteRegistration
                  : handleNextStep
              }
              disabled={state.isLoading}
            >
              <Text style={styles.primaryButtonText}>
                {state.isLoading
                  ? 'Processing...'
                  : currentStep === 5
                  ? 'Complete Registration'
                  : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
            disabled={state.isLoading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  gradient: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 200,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginVertical: 15,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },
  stepsIndicator: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  stepIndicatorContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  stepCheckmark: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '700',
  },
  stepLine: {
    flex: 1,
    height: 2,
    marginHorizontal: 4,
    backgroundColor: '#e0e0e0',
  },
  formContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 10,
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  fullWidthButton: {
    marginLeft: 0,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
  },
});

export default DriverOnboarding;
