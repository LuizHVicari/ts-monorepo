export interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SignUpResult {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
}
