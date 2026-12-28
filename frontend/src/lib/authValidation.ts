import { isValidE164PhoneNumber, normalizePhoneNumber } from './phone.ts';

export interface AuthValues { email: string; password: string; confirmPassword: string; name: string; phone: string }

export function validateAuth(v: AuthValues, isRegister: boolean): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = 'Enter an email address like name@example.com';
  if (!v.password) errors.password = 'Enter your password';
  if (!isRegister) return errors;

  if (!v.name.trim()) errors.name = 'Enter your name';
  if (v.password.length < 6) errors.password = 'Use at least 6 characters';
  if (v.password !== v.confirmPassword) errors.confirmPassword = 'The two passwords do not match';
  if (v.phone.trim() && !isValidE164PhoneNumber(normalizePhoneNumber(v.phone))) {
    errors.phone = 'Enter a phone number like +91 98765 43210';
  }
  return errors;
}
