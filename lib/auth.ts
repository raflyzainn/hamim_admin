import type { 
  LoginCredentials, 
  AuthResponse, 
  AuthError, 
  ApiLoginResponse, 
  AuthUser,
  ForgotPasswordSubmitEmailRequest,
  ForgotPasswordSubmitEmailResponse,
  ForgotPasswordVerifyCodeRequest,
  ForgotPasswordVerifyCodeResponse,
  ForgotPasswordResetRequest,
  ForgotPasswordResetResponse
} from "@/types/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.maqdisacademy.com/";

export async function login(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}Login/cek_login1`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        username: credentials.username,
        password: credentials.password,
        android_id: credentials.android_id,
      }),
    });

    if (!response.ok) {
      throw new Error("Login failed. Please check your credentials.");
    }

    const data: ApiLoginResponse = await response.json();
    
    if (!data.data || data.data.status !== "berhasil") {
      throw new Error("Login failed. Invalid username or password.");
    }

    if (credentials.rememberMe) {
      localStorage.setItem("hamim_user", JSON.stringify(data.data));
      localStorage.setItem("hamim_remember_me", "true");
    } else {
      sessionStorage.setItem("hamim_user", JSON.stringify(data.data));
    }

    return {
      user: data.data,
      success: true,
    };
  } catch (error) {
    console.error("Login error:", error);
    throw new Error(
      error instanceof Error ? error.message : "An error occurred during login"
    );
  }
}

export async function loginWithGoogle(): Promise<AuthResponse> {
  try {
    throw new Error("Google OAuth not implemented yet");
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "An error occurred during Google login"
    );
  }
}

export async function logout(): Promise<void> {
  try {
    const currentUser = getCurrentUser();
    
    if (currentUser) {
      const response = await fetch(`${API_BASE_URL}Login/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          id_user: currentUser.id_user,
        }),
      });

      if (!response.ok) {
        console.error("Logout API failed, but clearing local storage anyway");
      } else {
        const result = await response.json();
        console.log("Logout response:", result);
      }
    }

    localStorage.removeItem("hamim_user");
    localStorage.removeItem("hamim_remember_me");
    sessionStorage.removeItem("hamim_user");
    
    window.location.href = "/";
  } catch (error) {
    console.error("Logout error:", error);
    
    localStorage.removeItem("hamim_user");
    localStorage.removeItem("hamim_remember_me");
    sessionStorage.removeItem("hamim_user");
    
    window.location.href = "/";
  }
}

export function getCurrentUser(): AuthUser | null {
  try {
    const storedUser = localStorage.getItem("hamim_user");
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    
    const sessionUser = sessionStorage.getItem("hamim_user");
    if (sessionUser) {
      return JSON.parse(sessionUser);
    }
    
    return null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}


export function generateAndroidId(): string {
  return "web_" + Math.random().toString(36).substr(2, 9);
}

export function getSavedCredentials(): { username: string; password: string } | null {
  try {
    const saved = localStorage.getItem('hamim_saved_credentials');
    if (saved) {
      return JSON.parse(saved);
    }
    return null;
  } catch (error) {
    console.error('Error getting saved credentials:', error);
    return null;
  }
}


export function clearSavedCredentials(): void {
  localStorage.removeItem('hamim_saved_credentials');
}


export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}


export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^(\+62|62|0)[0-9]{9,12}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ""));
}


export function validatePasswordStrength(password: string): {
  isValid: boolean;
  message?: string;
} {
  if (password.length < 8) {
    return {
      isValid: false,
      message: "Password must be at least 8 characters long",
    };
  }

  return { isValid: true };
}


export async function forgotPasswordSubmitEmail(
  data: ForgotPasswordSubmitEmailRequest
): Promise<ForgotPasswordSubmitEmailResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}Register/submit_email_pass`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        email: data.email,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to submit email");
    }

    const result: ForgotPasswordSubmitEmailResponse = await response.json();
    
    if (result.error || result.status !== 200) {
      throw new Error(result.message || "Email tidak ditemukan");
    }

    return result;
  } catch (error) {
    console.error("Submit email error:", error);
    throw new Error(
      error instanceof Error ? error.message : "Terjadi kesalahan saat mengirim email"
    );
  }
}

export async function forgotPasswordVerifyCode(
  data: ForgotPasswordVerifyCodeRequest
): Promise<ForgotPasswordVerifyCodeResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}Register/apply_verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        email: data.email,
        kode: data.kode,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to verify code");
    }

    const result: ForgotPasswordVerifyCodeResponse = await response.json();
    
    if (result.error || result.status !== 200) {
      throw new Error(result.message || "Kode verifikasi tidak valid");
    }

    return result;
  } catch (error) {
    console.error("Verify code error:", error);
    throw new Error(
      error instanceof Error ? error.message : "Terjadi kesalahan saat verifikasi kode"
    );
  }
}


export async function forgotPasswordReset(
  data: ForgotPasswordResetRequest
): Promise<ForgotPasswordResetResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}Register/ubah_password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        email: data.email,
        password: data.password,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to reset password");
    }

    const result: ForgotPasswordResetResponse = await response.json();
    
    if (result.error || result.status !== 200) {
      throw new Error(result.message || "Gagal mengubah password");
    }

    return result;
  } catch (error) {
    console.error("Reset password error:", error);
    throw new Error(
      error instanceof Error ? error.message : "Terjadi kesalahan saat mengubah password"
    );
  }
}
