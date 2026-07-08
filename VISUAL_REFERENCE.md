# Driver Onboarding Flow - Visual & Technical Reference

## 📊 Complete Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    DRIVER ONBOARDING FLOW                        │
│                    (5-Step Wizard Process)                       │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ├─────────────────────────────────────────────────────────────┐
  │                                                               │
  ▼                                                               │
┌──────────────────────────────────────────┐                     │
│  STEP 1: Personal Information (20%)      │                     │
├──────────────────────────────────────────┤                     │
│ ✓ First Name *                           │                     │
│ ✓ Last Name *                            │                     │
│ ✓ Email Address * (validated)            │                     │
│ ✓ Phone Number * (validated)             │                     │
│ ✓ Profile Photo * (upload button)        │                     │
└──────────────────────────────────────────┘                     │
        │                                                         │
        │ [NEXT]                                                 │
        ▼                                                         │
┌──────────────────────────────────────────┐                     │
│  STEP 2: Licensing Info (40%)            │                     │
├──────────────────────────────────────────┤                     │
│ ✓ License Number *                       │                     │
│ ✓ License Class * (dropdown)             │                     │
│ ✓ Issue Date * (date picker)             │                     │
│ ✓ Expiration Date * (date picker)        │                     │
└──────────────────────────────────────────┘                     │
        │                                                         │
        │ [NEXT]                                                 │
        ▼                                                         │
┌──────────────────────────────────────────┐                     │
│  STEP 3: Vehicle Information (60%)       │                     │
├──────────────────────────────────────────┤                     │
│ ✓ Vehicle Make *                         │                     │
│ ✓ Vehicle Model *                        │                     │
│ ✓ Vehicle Year * (YYYY)                  │                     │
│ ✓ Vehicle Color                          │                     │
│ ✓ License Plate *                        │                     │
│ ✓ Vehicle Type * (Economy/Premium/Van)   │                     │
│   [🚗] [🚙] [🚐] (Visual Cards)          │                     │
└──────────────────────────────────────────┘                     │
        │                                                         │
        │ [NEXT]                                                 │
        ▼                                                         │
┌──────────────────────────────────────────┐                     │
│  STEP 4: Address & Compliance (80%)      │                     │
├──────────────────────────────────────────┤                     │
│ ✓ Street Address *                       │                     │
│ ✓ City *                                 │                     │
│ ✓ State & ZIP Code * (validated)         │                     │
│ ✓ Years of Experience *                  │                     │
│ ✓ Employment History (textarea)          │                     │
│ ✓ Background Check ✓ (toggle)            │                     │
│ ✓ Insurance Policy (upload button)       │                     │
│ ✓ Vehicle Registration (upload button)   │                     │
└──────────────────────────────────────────┘                     │
        │                                                         │
        │ [NEXT]                                                 │
        ▼                                                         │
┌──────────────────────────────────────────┐                     │
│  STEP 5: Verification & Payment (100%)   │                     │
├──────────────────────────────────────────┤                     │
│ REVIEW ALL PREVIOUS DATA:                │                     │
│  ├─ Personal Information                 │                     │
│  ├─ License Information                  │                     │
│  ├─ Vehicle Information                  │                     │
│  └─ Address Information                  │                     │
│                                          │                     │
│ PAYMENT INFORMATION:                     │                     │
│ ✓ Bank Name *                            │                     │
│ ✓ Account Routing Number                 │                     │
│ ✓ Account Number * (secure)              │                     │
│                                          │                     │
│ [SUBMIT REGISTRATION]                    │                     │
│   ↓ Logs JSON to console                 │                     │
│   ↓ Shows alert confirmation             │                     │
│   ↓ Ready for backend POST                │                     │
└──────────────────────────────────────────┘                     │
        │                                                         │
        ▼                                                         │
    SUCCESS
        │
        └─── JSON Logged to Console
        │
        └─── Alert Confirmation
        │
        └─── Ready for Backend Integration
  
  [BACK] - Available at steps 2-5
  [CANCEL] - Available at all steps
```

---

## 🎨 UI Component Hierarchy

```
DriverOnboarding (Main Container)
├── SafeAreaView
│   └── LinearGradient (Purple Gradient)
│       └── KeyboardAvoidingView
│           ├── ScrollView
│           │   ├── Header
│           │   │   ├── Title: "Driver Registration"
│           │   │   └── Subtitle: "Step X of 5"
│           │   │
│           │   ├── Progress Section
│           │   │   ├── Progress Bar (Animated)
│           │   │   └── Percentage Text
│           │   │
│           │   ├── Step Indicators
│           │   │   ├── [1]─────[2]─────[3]─────[4]─────[5]
│           │   │   └── (Shows completion with ✓)
│           │   │
│           │   └── Form Content (Conditional Rendering)
│           │       ├── Step1PersonalInfo
│           │       ├── Step2LicenseInfo
│           │       ├── Step3VehicleInfo
│           │       ├── Step4AddressBackground
│           │       └── Step5VerificationReview
│           │
│           └── Navigation Footer
│               ├── [Back] Button (Step 2-5 only)
│               ├── [Next] or [Complete] Button
│               └── [Cancel] Link
```

---

## 📝 State Object Structure

```
ROOT STATE: {
  
  data: DriverRegistrationData {
    
    // STEP 1 - PERSONAL INFORMATION
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    dateOfBirth: string,
    
    // STEP 2 - LICENSE INFORMATION
    licenseNumber: string,
    licenseExpiry: string,           // Format: YYYY-MM-DD
    licenseClass: string,            // "Class A" | "Class B" | ... | "Class E"
    licenseIssueDate: string,        // Format: YYYY-MM-DD
    
    // STEP 3 - VEHICLE INFORMATION
    vehicleType: string,             // "economy" | "premium" | "delivery_van"
    vehicleRegistration: string,     // License plate (ABC1234)
    vehicleInsuranceNumber: string,  // Insurance policy number
    vehicleManufacturer: string,     // Make (BMW, Toyota, etc)
    vehicleModel: string,            // Model (3 Series, Camry, etc)
    vehicleYear: string,             // YYYY format (2022)
    
    // STEP 4 - ADDRESS & BACKGROUND
    streetAddress: string,           // Street address
    city: string,                    // City name
    state: string,                   // 2-letter state code (NY, CA)
    zipCode: string,                 // 12345 or 12345-6789
    yearsOfExperience: string,       // Number of years
    employmentHistory: string,       // Text description
    backgroundCheckConsent: boolean, // true/false
    
    // STEP 5 - PAYMENT & PAYOUT
    bankName?: string,               // Bank name
    accountRoutingNumber?: string,   // Routing number
    accountNumber?: string,          // Account number (secure)
    
    // DOCUMENTS
    documentUploadUrl?: string,      // Document storage URL
    profilePhotoUrl?: string,        // Profile photo URL
  },
  
  errors: {
    [fieldName]: string              // Error messages per field
  },
  
  isLoading: boolean                 // Submit state
}
```

---

## 🔐 Validation Rules Matrix

```
┌─────────────────────┬──────────────┬──────────────┬─────────────┐
│ Field               │ Type         │ Validation   │ Required    │
├─────────────────────┼──────────────┼──────────────┼─────────────┤
│ firstName           │ string       │ min 2 chars  │ *           │
│ lastName            │ string       │ min 2 chars  │ *           │
│ email               │ string       │ email regex  │ *           │
│ phoneNumber         │ string       │ 10+ digits   │ *           │
│ dateOfBirth         │ string       │ date format  │ optional    │
│                     │              │              │             │
│ licenseNumber       │ string       │ 5+ alphanum  │ *           │
│ licenseExpiry       │ date         │ future date  │ *           │
│ licenseClass        │ enum         │ A-E          │ *           │
│ licenseIssueDate    │ date         │ valid date   │ *           │
│                     │              │              │             │
│ vehicleManufacturer │ string       │ not empty    │ *           │
│ vehicleModel        │ string       │ not empty    │ *           │
│ vehicleYear         │ string       │ 1900-2026    │ *           │
│ vehicleColor        │ string       │ none         │ optional    │
│ vehicleRegistration │ string       │ 3-8 alphanum │ *           │
│ vehicleType         │ enum         │ 3 options    │ *           │
│                     │              │              │             │
│ streetAddress       │ string       │ not empty    │ *           │
│ city                │ string       │ not empty    │ *           │
│ state               │ string       │ 2 chars      │ *           │
│ zipCode             │ string       │ ZIP pattern  │ *           │
│ yearsOfExperience   │ string       │ number       │ *           │
│ employmentHistory   │ string       │ none         │ optional    │
│ backgroundCheck     │ boolean      │ must be true │ *           │
│                     │              │              │             │
│ bankName            │ string       │ not empty    │ *           │
│ accountRoutingNum   │ string       │ numeric      │ optional    │
│ accountNumber       │ string       │ 8-17 digits  │ *           │
└─────────────────────┴──────────────┴──────────────┴─────────────┘

LEGEND:
* = Required field
optional = Not required
regex = Regular expression pattern
pattern = Specific format required
enum = Select from predefined list
```

---

## 🎨 Color Scheme & Styling

```
GRADIENT BACKGROUND:
┌──────────────────────┐
│  #667eea    ←──────→ │
│  (Start)             │
│     ↘               │
│      ↘              │
│       ↘             │
│        #764ba2      │  
│        (End)        │
└──────────────────────┘

COMPONENT COLORS:
─────────────────────────────────────────────

Primary Elements:
  • Active Step Indicator: #667eea (Purple)
  • Completed Step Indicator: #667eea (Purple)
  • Inactive Step Indicator: #e0e0e0 (Light Gray)
  • Progress Bar Fill: #fff (White)
  • Button Text: #667eea (Purple on white)

Input Elements:
  • Input Background: rgba(255, 255, 255, 0.95)
  • Input Border: transparent (default)
  • Input Border (Error): #ff6b6b (Red)
  • Input Text: #333 (Dark)
  • Placeholder Text: #999 (Medium Gray)

Text Elements:
  • Title: #fff (White)
  • Description: rgba(255, 255, 255, 0.8)
  • Label: #fff (White)
  • Error Message: #ff6b6b (Red)
  • Info Text: rgba(255, 255, 255, 0.8)

Background Elements:
  • Form Container: Linear Gradient
  • Info Box: rgba(255, 255, 255, 0.1)
  • Error Input: rgba(255, 107, 107, 0.05) (Red tint)
  • Warning Box: rgba(255, 193, 7, 0.1) (Yellow tint)

Border Elements:
  • Document Upload: Dashed rgba(255, 255, 255, 0.4)
  • Section Border: rgba(255, 255, 255, 0.2)
```

---

## 📱 Layout Dimensions

```
SPACING & SIZING:
──────────────────────────────────────

Horizontal Padding: 20px (all containers)
Vertical Padding: 20px (sections)
Component Margin: 16px (form groups)
Component Margin (Large): 20px (sections)

Input Field Heights:
  • Standard TextInput: 44px (12px vert + 20px content)
  • Multiline TextInput: 100px min
  • Button Height: 50px (14px vert padding)

Progress Bar:
  • Height: 8px
  • Border Radius: 4px
  
Step Indicators:
  • Dot Size: 36x36px
  • Line Height: 2px
  • Line Spacing: 4px

Photo Upload Area:
  • Height: 200px
  • Border Width: 2px (dashed)

Card Elements:
  • Border Radius: 10-12px
  • Elevation: 5
  • Shadow Radius: 8px

Button Sizing:
  • Full Width: 100% (minus margins)
  • Back + Next: 50% each (minus gap)
  • Gap Between: 12px
```

---

## 🔄 Navigation Flow Logic

```
STEP NAVIGATION STATE MACHINE:

START
  ↓
STEP 1 ──→ [NEXT] ──→ STEP 2
             ↓
             └─→ Valid? ─→ YES ──→ Continue
                                    ↓
                             STEP 2 ──→ [NEXT] ──→ STEP 3
                                ↓
                            [BACK] ←─── STEP 3 [NEXT] ──→ STEP 4
                                         (validate each)
                                              ↓
                                         STEP 4 ──→ [NEXT] ──→ STEP 5
                                              ↓
                                         STEP 5 ──→ [SUBMIT]
                                              ↓
                                         VALIDATE
                                              ↓
                                         LOG JSON
                                              ↓
                                         SHOW ALERT
                                              ↓
                                         COMPLETE

[CANCEL] - Available at any step, exits flow

[BACK] - Available at steps 2-5:
  STEP 2 ──[BACK]──→ STEP 1
  STEP 3 ──[BACK]──→ STEP 2
  STEP 4 ──[BACK]──→ STEP 3
  STEP 5 ──[BACK]──→ STEP 4

Progress Updates:
  Step 1 → 20% complete
  Step 2 → 40% complete
  Step 3 → 60% complete
  Step 4 → 80% complete
  Step 5 → 100% complete
```

---

## 📊 Data Collection Summary

```
┌──────────┬──────────┬──────────┬──────────┬──────────┐
│  STEP 1  │  STEP 2  │  STEP 3  │  STEP 4  │  STEP 5  │
├──────────┼──────────┼──────────┼──────────┼──────────┤
│ 5 Fields │ 4 Fields │ 6 Fields │ 8 Fields │ 3 Fields │
│ 1 Photo  │          │ 1 Enum   │ 1 Toggle │ + Review │
│          │          │ 1 Enum   │ 2 Docs   │ + Logs   │
├──────────┼──────────┼──────────┼──────────┼──────────┤
│Personal: │License:  │Vehicle:  │Address:  │Payment:  │
│          │          │          │          │          │
│✓ Name    │✓ Number  │✓ Make    │✓ Street  │✓ Bank    │
│✓ Email   │✓ Class   │✓ Model   │✓ City    │✓ Account │
│✓ Phone   │✓ Issued  │✓ Year    │✓ State   │  Routing │
│✓ Photo   │✓ Expires │✓ Color   │✓ ZIP     │          │
│          │          │✓ Plate   │✓ Years   │Summary:  │
│          │          │✓ Type    │✓ History │          │
│          │          │          │✓ Check   │✓ All Data│
│          │          │          │✓ Docs    │✓ Review  │
├──────────┼──────────┼──────────┼──────────┼──────────┤
│Errors:   │Errors:   │Errors:   │Errors:   │Errors:   │
│Name, Fmt │License   │Vehicle   │Address   │Payment   │
│Email     │Dates     │Year      │ZIP       │Validation
│Phone     │Class     │Plate     │          │          │
└──────────┴──────────┴──────────┴──────────┴──────────┘

TOTAL: 27 Form Fields + 3 Payment Fields + Full Data Review
```

---

## 🚀 Redux/State Flow

```
USER ACTION
    ↓
Component Event Handler (onClick, onChangeText, etc)
    ↓
updateField() or updateErrors() called
    ↓
Dispatch Action to Reducer
    ↓
Reducer processes action:
  ├─ UPDATE_FIELD → state.data[field] = value
  ├─ UPDATE_ERRORS → state.errors = newErrors
  ├─ SET_LOADING → state.isLoading = value
  └─ RESET_FORM → state = initialState
    ↓
New State Object Created (Immutable)
    ↓
Component Re-renders with New State
    ↓
UI Updates:
  ├─ Input values change
  ├─ Error messages appear/disappear
  ├─ Progress bar updates
  ├─ Step indicators update
  └─ Buttons enable/disable
```

---

## 📋 Complete Field Mapping

```
STORAGE → DISPLAY → VALIDATION

Step 1:
  firstName → TextInput → NotEmpty + MinLength
  lastName → TextInput → NotEmpty + MinLength
  email → TextInput → EmailFormat
  phoneNumber → TextInput → DigitsOnly + MinLength
  profilePhotoUrl → Image/Button → Required

Step 2:
  licenseNumber → TextInput → Alphanumeric + MinLength
  licenseClass → Dropdown → EnumSelect
  licenseIssueDate → DatePicker → DateFormat
  licenseExpiry → DatePicker → FutureDate

Step 3:
  vehicleManufacturer → TextInput → NotEmpty
  vehicleModel → TextInput → NotEmpty
  vehicleYear → TextInput → YearFormat + Range
  vehicleColor → TextInput → (Optional)
  vehicleRegistration → TextInput → PlateFormat
  vehicleType → Picker+Cards → EnumSelect

Step 4:
  streetAddress → TextInput → NotEmpty
  city → TextInput → NotEmpty
  state → TextInput → StateCode
  zipCode → TextInput → ZIPFormat
  yearsOfExperience → TextInput → Numeric
  employmentHistory → TextInput Multiline → (Optional)
  backgroundCheckConsent → Toggle → MustBeTrue
  documentUploadUrl → Upload Button → (Placeholder)

Step 5:
  (All previous displayed in review)
  bankName → TextInput → NotEmpty
  accountRoutingNumber → TextInput → (Optional)
  accountNumber → TextInput Secure → DigitsOnly + Range
```

---

This visual reference guide covers all aspects of the driver onboarding system architecture, UI layout, data flow, and implementation details!
