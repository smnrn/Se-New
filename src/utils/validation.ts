// Form validation utilities

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean;
  message?: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export function validateField(
  value: any,
  rules: ValidationRule
): string | null {
  // Required validation
  if (rules.required && (!value || value.toString().trim() === '')) {
    return rules.message || 'This field is required';
  }

  // If field is empty and not required, skip other validations
  if (!value || value.toString().trim() === '') {
    return null;
  }

  // Min length validation
  if (rules.minLength && value.toString().length < rules.minLength) {
    return `Minimum length is ${rules.minLength} characters`;
  }

  // Max length validation
  if (rules.maxLength && value.toString().length > rules.maxLength) {
    return `Maximum length is ${rules.maxLength} characters`;
  }

  // Pattern validation
  if (rules.pattern && !rules.pattern.test(value.toString())) {
    return rules.message || 'Invalid format';
  }

  // Custom validation
  if (rules.custom && !rules.custom(value)) {
    return rules.message || 'Validation failed';
  }

  return null;
}

export function validateForm(
  data: { [key: string]: any },
  rules: { [key: string]: ValidationRule }
): ValidationErrors {
  const errors: ValidationErrors = {};

  for (const [field, fieldRules] of Object.entries(rules)) {
    const error = validateField(data[field], fieldRules);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

// Common validation patterns
export const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^(\+63|0)[0-9]{10}$/,
  sssNo: /^\d{2}-\d{7}-\d$/,
  tinNo: /^\d{3}-\d{3}-\d{3}-\d{3}$/,
  philhealthNo: /^\d{2}-\d{9}-\d$/,
  pagibigNo: /^\d{4}-\d{4}-\d{4}$/,
  url: /^https?:\/\/.+/,
};

// Personal Background validation rules
export const personalBackgroundRules = {
  firstName: {
    required: true,
    minLength: 2,
    maxLength: 100,
    message: 'First name is required',
  },
  middleName: {
    maxLength: 100,
  },
  lastName: {
    required: true,
    minLength: 2,
    maxLength: 100,
    message: 'Last name is required',
  },
  age: {
    required: true,
    custom: (value: any) => {
      const age = parseInt(value);
      return !isNaN(age) && age >= 18 && age <= 45;
    },
    message: 'Age must be between 18 and 45 years old',
  },
  birthPlace: {
    required: true,
    message: 'Birth place is required',
  },
  gender: {
    required: true,
    message: 'Gender is required',
  },
  birthDate: {
    required: true,
    message: 'Birth date is required',
  },
  citizenship: {
    required: true,
    message: 'Citizenship is required',
  },
  civilStatus: {
    required: true,
    message: 'Civil status is required',
  },
  presentAddress: {
    required: true,
    minLength: 10,
    message: 'Present address is required',
  },
  provincialAddress: {
    minLength: 10,
  },
  contactNo: {
    required: true,
    pattern: patterns.phone,
    message: 'Valid contact number is required',
  },
  height: {
    required: true,
    message: 'Height is required',
  },
  weight: {
    required: true,
    message: 'Weight is required',
  },
  email: {
    required: true,
    pattern: patterns.email,
    message: 'Valid email address is required',
  },
  religion: {
    required: true,
    message: 'Religion is required',
  },
  facebookName: {
    required: true,
    message: 'Facebook name is required',
  },
  dialects: {
    required: true,
    message: 'Dialects/Languages is required',
  },
  sssNo: {
    required: true,
    pattern: patterns.sssNo,
    message: 'Valid SSS number is required (format: XX-XXXXXXX-X)',
  },
  philhealthNo: {
    required: true,
    pattern: patterns.philhealthNo,
    message: 'Valid PhilHealth number is required (format: XX-XXXXXXXXX-X)',
  },
  tinNo: {
    required: true,
    pattern: patterns.tinNo,
    message: 'Valid TIN is required (format: XXX-XXX-XXX-XXX)',
  },
  pagibigNo: {
    required: true,
    pattern: patterns.pagibigNo,
    message: 'Valid Pag-IBIG number is required (format: XXXX-XXXX-XXXX)',
  },
};

// Educational Background validation rules
export const educationalBackgroundRules = {
  schoolName: {
    required: true,
    minLength: 3,
    message: 'School name is required',
  },
  schoolAddress: {
    required: true,
    minLength: 10,
    message: 'School address is required',
  },
  fromYear: {
    required: true,
    pattern: /^\d{4}$/,
    message: 'Valid year is required (YYYY)',
  },
  toYear: {
    required: true,
    pattern: /^\d{4}$/,
    message: 'Valid year is required (YYYY)',
  },
  highestGrade: {
    required: true,
    message: 'Highest grade/level completed is required',
  },
};

// Employment Background validation rules
export const employmentBackgroundRules = {
  company: {
    minLength: 3,
    message: 'Company name must be at least 3 characters',
  },
  position: {
    minLength: 3,
    message: 'Position must be at least 3 characters',
  },
  address: {
    minLength: 10,
    message: 'Address must be at least 10 characters',
  },
  fromDate: {
    message: 'From date is required',
  },
  toDate: {
    message: 'To date is required',
  },
  contactPerson: {
    minLength: 3,
    message: 'Contact person name must be at least 3 characters',
  },
  contactNumber: {
    pattern: patterns.phone,
    message: 'Valid contact number is required',
  },
  detachmentName: {
    minLength: 3,
    message: 'Detachment name must be at least 3 characters',
  },
  reasonForLeaving: {
    minLength: 5,
    message: 'Reason for leaving must be at least 5 characters',
  },
};

// Training validation rules
export const trainingRules = {
  title: {
    required: true,
    minLength: 3,
    message: 'Training title is required',
  },
  institution: {
    required: true,
    minLength: 3,
    message: 'Institution name is required',
  },
  date: {
    required: true,
    message: 'Date is required',
  },
  duration: {
    required: true,
    message: 'Duration is required',
  },
};

// Reference validation rules
export const referenceRules = {
  name: {
    required: true,
    minLength: 3,
    message: 'Reference name is required',
  },
  position: {
    required: true,
    minLength: 3,
    message: 'Position is required',
  },
  company: {
    required: true,
    minLength: 3,
    message: 'Company name is required',
  },
  contactNo: {
    required: true,
    pattern: patterns.phone,
    message: 'Valid contact number is required',
  },
};

// Certification validation rules
export const certificationRules = {
  certified: {
    required: true,
    custom: (value: any) => value === true,
    message: 'You must certify the information before proceeding',
  },
  printedName: {
    required: true,
    minLength: 3,
    message: 'Printed name is required',
  },
};

// Check if form has errors
export function hasErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

// Get first error message
export function getFirstError(errors: ValidationErrors): string | null {
  const keys = Object.keys(errors);
  return keys.length > 0 ? errors[keys[0]] : null;
}

// Display validation errors
export function showValidationError(fieldName: string, error: string) {
  // You can integrate with your toast/notification system here
  console.error(`Validation error in ${fieldName}: ${error}`);
}
