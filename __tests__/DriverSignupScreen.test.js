jest.mock('@react-native-firebase/firestore', () => ({
  __esModule: true,
  default: () => ({
    collection: () => ({
      add: jest.fn().mockResolvedValue({}),
    }),
    FieldValue: {
      serverTimestamp: jest.fn(() => 'timestamp'),
    },
  }),
}));

import { validateDriverSignup } from '../DriverSignupScreen';

describe('validateDriverSignup', () => {
  it('rejects empty required fields', () => {
    const result = validateDriverSignup({
      fullName: '',
      phoneNumber: '',
      vehicleType: '',
      licensePlate: '',
    });

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Please fill in all required fields.');
  });

  it('rejects invalid phone format', () => {
    const result = validateDriverSignup({
      fullName: 'Jane Doe',
      phoneNumber: '123',
      vehicleType: 'Sedan',
      licensePlate: 'ABC-123',
    });

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Please enter a valid phone number.');
  });

  it('accepts valid input', () => {
    const result = validateDriverSignup({
      fullName: 'Jane Doe',
      phoneNumber: '+1234567890',
      vehicleType: 'Sedan',
      licensePlate: 'ABC-123',
    });

    expect(result.isValid).toBe(true);
    expect(result.error).toBe('');
  });
});
