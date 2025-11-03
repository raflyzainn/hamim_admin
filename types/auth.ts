export interface LoginCredentials {
  username: string; // email or phone number
  password: string;
  android_id: string;
  rememberMe?: boolean;
}

export interface AuthUser {
  id_user: string;
  nama: string;
  usia: string | null;
  alamat: string | null;
  no_wa: string;
  email: string;
  tgl_gabung: string;
}

export interface ApiLoginResponse {
  data: {
    status: string;
    id_user: string;
    nama: string;
    usia: string | null;
    alamat: string | null;
    no_wa: string;
    email: string;
    tgl_gabung: string;
  };
}

export interface AuthResponse {
  user: AuthUser;
  success: boolean;
}

export interface AuthError {
  message: string;
  code?: string;
}

export interface ForgotPasswordSubmitEmailRequest {
  email: string;
}

export interface ForgotPasswordSubmitEmailResponse {
  status: number;
  error: boolean;
  message: string;
}

export interface ForgotPasswordVerifyCodeRequest {
  email: string;
  kode: string;
}

export interface ForgotPasswordVerifyCodeResponse {
  status: number;
  error: boolean;
  message: string;
}

export interface ForgotPasswordResetRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordResetResponse {
  status: number;
  error: boolean;
  message: string;
}
