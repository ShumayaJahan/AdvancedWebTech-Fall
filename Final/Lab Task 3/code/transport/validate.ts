export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!/^[A-Za-z ]{3,}$/.test(values.fullName.trim()) || values.fullName.trim().length < 3) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId.trim())) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email.trim())) {
    errors.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile.trim())) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!ROUTES.includes(values.route)) {
    errors.route = "Select a route";
  }

  if (!SLOTS.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }

  const months = Number(values.months);
  if (values.months === "" || !Number.isInteger(months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  if (values.password.length < 8 || !/[A-Z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = "Weak password";
  }

  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

export type Strength = "weak" | "medium" | "strong";

export function passwordStrength(password: string): Strength {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}
