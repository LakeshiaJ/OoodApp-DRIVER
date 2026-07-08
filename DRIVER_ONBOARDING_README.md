# Driver Onboarding & Registration Flow

Complete 5-step wizard for collecting driver information with state management, form validation, and modern UI for React Native CLI applications.

## 📋 Overview

This multi-step driver registration system collects comprehensive data across 5 chronological steps, with real-time validation, modern UI components, and complete state aggregation ready for backend integration.

## 🎯 Features

- ✅ **5-Step Wizard Interface** - Chronological progression with step indicators
- ✅ **State Management** - Single aggregated `driverData` object structure
- ✅ **Form Validation** - Real-time validation on each step
- ✅ **Visual Progress Tracking** - Progress bar + step indicators with checkmarks
- ✅ **Modern UI** - Gradient backgrounds, smooth transitions, error states
- ✅ **Document Upload UI** - Placeholder buttons for documents and photos
- ✅ **Responsive Layout** - Handles keyboard, scrolling, and orientation
- ✅ **JSON Payload Logging** - Console logging of complete data structure
- ✅ **API Integration Ready** - POST request placeholders for backend

## 📁 File Structure

```
OoodDriversApp/
├── DriverOnboarding.tsx                 # Main component (state, navigation)
├── DriverOnboarding.example.tsx         # Usage examples and documentation
├── onboarding/
│   ├── Step1PersonalInfo.tsx           # Personal information form
│   ├── Step2LicenseInfo.tsx            # Driver's license details
│   ├── Step3VehicleInfo.tsx            # Vehicle information & type selection
│   ├── Step4AddressBackground.tsx      # Address, background check, documents
│   └── Step5VerificationReview.tsx     # Review & payment information
```

## 📝 Step Details

### Step 1: Personal Information
**Collects:**
- First name *
- Last name *
- Email address * (validated)
- Phone number * (validated)
- Profile photo * (upload placeholder)

**Validation:**
- All fields required
- Email must be valid format
- Phone must be 10+ digits
- Profile photo required

---

### Step 2: Professional & Licensing
**Collects:**
- Driver's license number *
- License class * (dropdown: A, B, C, D, E)
- License issue date *
- License expiration date * (must be future date)

**Validation:**
- License number: 5+ alphanumeric characters
- All dates required and valid
- Expiration must be in future
- License class required

---

### Step 3: Vehicle Information
**Collects:**
- Vehicle make (manufacturer) *
- Vehicle model *
- Vehicle year * (YYYY format, 1900-current)
- Vehicle color
- License plate number *
- Vehicle type * (Economy, Premium, Delivery Van)

**Validation:**
- Make, model, year required
- Year must be valid (1900-current year)
- License plate: 3-8 alphanumeric characters
- Vehicle type selection required

**UI Features:**
- Dropdown selector for vehicle type
- Visual card buttons for quick vehicle type selection

---

### Step 4: Safety & Compliance
**Collects:**
- Street address *
- City *
- State *
- ZIP code * (validated)
- Years of driving experience *
- Employment history (optional textarea)
- Background check consent * (toggle)
- Insurance policy document (upload placeholder)
- Vehicle registration logbook (upload placeholder)

**Validation:**
- Address fields required
- ZIP code: Valid US format (12345 or 12345-6789)
- Years of experience required
- Background check consent must be enabled
- Documents: Upload UI ready (implement image picker)

**UI Features:**
- Document upload UI with icons
- Toggle switch for background check consent
- Info box about document requirements

---

### Step 5: Verification & Review
**Collects & Reviews:**
- All previous data displayed in review sections
- Bank name *
- Account routing number (optional)
- Account number * (8-17 digits, shown as secure input)

**Features:**
- Complete data review sections with icons
- Real-time data display from all previous steps
- Payment/payout information section
- Warning box about data accuracy
- Submit button with JSON payload logging

**On Submit:**
- Validates all payment fields
- Logs complete JSON payload to console
- Shows alert with payload preview
- Ready for backend API integration

## 🔄 State Management

All data is stored in a single aggregated structure:

```typescript
interface DriverRegistrationData {
  // Step 1: Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;

  // Step 2: License Information
  licenseNumber: string;
  licenseExpiry: string;
  licenseClass: string;
  licenseIssueDate: string;

  // Step 3: Vehicle Information
  vehicleType: string;
  vehicleRegistration: string;
  vehicleInsuranceNumber: string;
  vehicleManufacturer: string;
  vehicleModel: string;
  vehicleYear: string;

  // Step 4: Address & Background
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  yearsOfExperience: string;
  employmentHistory: string;
  backgroundCheckConsent: boolean;

  // Step 5: Payment
  bankName?: string;
  accountRoutingNumber?: string;
  accountNumber?: string;

  // Documents
  documentUploadUrl?: string;
  profilePhotoUrl?: string;
}
```

### State Management Architecture

- **useReducer Hook**: Manages all form state transitions
- **Single Reducer Function**: Handles UPDATE_FIELD, UPDATE_ERRORS, SET_LOADING, RESET_FORM actions
- **Immutable Updates**: All state updates create new objects
- **Error State**: Tracks validation errors per field

## 🎨 UI/UX Features

### Visual Design
- **Gradient Background**: Purple gradient (667eea → 764ba2)
- **Color Scheme**: Modern purple with white accents
- **Typography**: Clear hierarchy with bold section titles
- **Spacing**: Consistent 12-16px spacing throughout
- **Border Radius**: 10-12px for modern rounded corners

### Interactive Elements
- **Progress Bar**: Animated fill showing completion percentage
- **Step Indicators**: Visual dots with checkmarks for completed steps
- **Error States**: Red borders and text for validation errors
- **Info Boxes**: Light background boxes with helpful information
- **Toggle Switches**: For consent checkboxes
- **Document Upload UI**: Dashed borders and file icons
- **Vehicle Type Cards**: Visual selector with emojis

### Responsiveness
- **ScrollView**: Handles content overflow
- **KeyboardAvoidingView**: Prevents keyboard from covering inputs
- **Flexible Layouts**: Adapts to different screen sizes
- **Dynamic Button Sizing**: Full width on first step, split on others

## ⚙️ Technical Implementation

### Dependencies
```json
{
  "react-native": "0.7x+",
  "expo-linear-gradient": "for gradient backgrounds",
  "typescript": "for type safety"
}
```

### Core Hooks
- `useState`: For showing/hiding pickers
- `useReducer`: For aggregate state management
- `useEffect`: For real-time validation

### Navigation Flow
```
Step 1 → Step 2 → Step 3 → Step 4 → Step 5 → Submit
  ↓                                            
Return to previous step (Back button)
Cancel at any step (Cancel button)
```

## 🔍 Validation Rules

### Email Validation
```regex
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

### Phone Number Validation
- Extracts digits only: `/\D/g`
- Requires 10+ digits

### License Plate Validation
```regex
/^[A-Z0-9]{3,8}$/
```

### ZIP Code Validation
```regex
/^\d{5}(-\d{4})?$/
```

### Account Number Validation
```regex
/^\d{8,17}$/
```

### Year Validation
- Must be 4 digits
- Must be between 1900 and current year
- Cannot be future year

## 📤 JSON Payload Example

When registration is submitted, the complete data structure is logged to console:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+1-555-123-4567",
  "dateOfBirth": "1990-05-15",
  "licenseNumber": "DL123456",
  "licenseExpiry": "2028-12-31",
  "licenseClass": "Class B",
  "licenseIssueDate": "2023-01-15",
  "vehicleType": "premium",
  "vehicleRegistration": "ABC1234",
  "vehicleInsuranceNumber": "INS-789456",
  "vehicleManufacturer": "BMW",
  "vehicleModel": "3 Series",
  "vehicleYear": "2022",
  "streetAddress": "123 Main Street",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "yearsOfExperience": "5",
  "employmentHistory": "Previously worked as...",
  "backgroundCheckConsent": true,
  "bankName": "Chase Bank",
  "accountRoutingNumber": "123456789",
  "accountNumber": "9876543210",
  "documentUploadUrl": "https://...",
  "profilePhotoUrl": "https://..."
}
```

## 🚀 Usage

### Basic Implementation

```typescript
import React from 'react';
import DriverOnboarding, { DriverRegistrationData } from './DriverOnboarding';
import { Alert } from 'react-native';

export default function App() {
  const handleRegistrationComplete = (data: DriverRegistrationData) => {
    // Data logged to console as JSON
    console.log('Registration Complete:', JSON.stringify(data, null, 2));
    
    // Submit to backend
    submitToBackend(data);
  };

  const handleCancel = () => {
    Alert.alert('Cancelled', 'Registration cancelled by user');
  };

  return (
    <DriverOnboarding
      onRegistrationComplete={handleRegistrationComplete}
      onCancel={handleCancel}
    />
  );
}
```

### With Backend Integration

```typescript
async function submitToBackend(data: DriverRegistrationData) {
  try {
    const response = await fetch('https://your-api.com/driver/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    
    if (response.ok) {
      Alert.alert('Success', 'Registration completed!');
    } else {
      Alert.alert('Error', result.message || 'Registration failed');
    }
  } catch (error) {
    Alert.alert('Error', 'Network request failed');
  }
}
```

## 🔧 Customization

### Modify Colors
Update the gradient colors in `DriverOnboarding.tsx`:
```typescript
<LinearGradient 
  colors={['#667eea', '#764ba2']} 
  // Change to your desired colors
/>
```

### Add Custom Validation
Extend validation logic in each step component's `validateStep()` function.

### Implement Real Image Picker
Replace Alert-based image selection with:
- `expo-image-picker`
- `react-native-image-picker`
- Or your preferred library

### Add Date Picker
Implement real date picker in Step 2:
- `@react-native-community/datetimepicker`
- Or custom date picker component

### Document Upload
Implement actual document upload:
```typescript
const handleDocumentUpload = async () => {
  // Use expo-document-picker or similar
  const result = await DocumentPicker.getDocumentAsync({
    type: "application/pdf",
  });
  
  if (!result.cancelled) {
    uploadToCloudStorage(result.uri);
  }
};
```

## 📦 Installation

1. Copy all files to your project:
   ```bash
   cp -r onboarding/ your-project/
   cp DriverOnboarding.tsx your-project/
   ```

2. Install dependencies:
   ```bash
   npm install expo-linear-gradient
   # or
   yarn add expo-linear-gradient
   ```

3. Import and use in your app

## 🐛 Troubleshooting

### Form Not Validating
- Check that `updateErrors` is being called
- Verify validation logic in each step component

### Gradient Not Showing
- Ensure `expo-linear-gradient` is installed
- Check that LinearGradient is imported correctly

### Keyboard Covering Inputs
- Verify KeyboardAvoidingView is wrapping content
- Check `behavior` prop matches platform

### Data Not Persisting
- Confirm useReducer actions are dispatching correctly
- Check that updateField callbacks are firing

## 📚 Component API

### DriverOnboarding Props
```typescript
interface DriverOnboardingProps {
  onRegistrationComplete?: (data: DriverRegistrationData) => void;
  onCancel?: () => void;
}
```

### Step Component Props
```typescript
interface StepProps {
  data: DriverRegistrationData;
  errors: { [key: string]: string };
  updateField: (field: string, value: any) => void;
  updateErrors: (errors: { [key: string]: string }) => void;
}
```

## 🎓 Learning Points

This implementation demonstrates:
- React Native form patterns
- TypeScript interfaces for type safety
- useReducer for complex state management
- Real-time form validation
- Conditional rendering
- ScrollView and KeyboardAvoidingView
- Custom styling with StyleSheet
- Step-by-step wizard patterns
- Error handling and display
- JSON serialization for API calls

## 📄 License

MIT License - Feel free to modify and use in your projects

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

For questions or issues, refer to the example file or documentation in code comments.
