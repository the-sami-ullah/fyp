export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 12) {
    errors.push('Password must be at least 12 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return { isValid: errors.length === 0, errors };
};

export const validateName = (name: string): boolean => {
  return name.length >= 2 && name.length <= 100;
};

export const getFieldError = (field: string, value: string): string | null => {
  switch (field) {
    case 'email':
      if (!value) return 'Email is required';
      if (!validateEmail(value)) return 'Please enter a valid email address';
      return null;
    case 'password':
      if (!value) return 'Password is required';
      const validation = validatePassword(value);
      if (!validation.isValid) return validation.errors[0];
      return null;
    case 'confirmPassword':
      return null;
    case 'name':
      if (!value) return 'Full name is required';
      if (!validateName(value)) return 'Name must be between 2 and 100 characters';
      return null;
    default:
      return null;
  }
};