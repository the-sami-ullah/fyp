export type UserRole = 'Patient' | 'Clinician' | 'Researcher' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface Patient extends User {
  role: 'Patient';
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  medicalHistory?: string[];
}

export interface Clinician extends User {
  role: 'Clinician';
  specialization: string;
  licenseNumber: string;
  hospital: string;
}

export interface Researcher extends User {
  role: 'Researcher';
  institution: string;
  researchArea: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user?: User;
}