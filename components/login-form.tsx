"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff} from "lucide-react";
import { login, loginWithGoogle, generateAndroidId } from "@/lib/auth";
import { PageLoading } from "@/components/ui/loading";
import type { LoginCredentials } from "@/types/auth";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showFullLoading, setShowFullLoading] = useState(false);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('reset') === 'success') {
      setSuccessMessage('Password berhasil diubah! Silakan login dengan password baru Anda.');
      window.history.replaceState({}, '', '/');
      
      setTimeout(() => setSuccessMessage(null), 5000);
    }

    const savedCredentials = localStorage.getItem('hamim_saved_credentials');
    if (savedCredentials) {
      try {
        const { username: savedUsername, password: savedPassword } = JSON.parse(savedCredentials);
        setUsername(savedUsername);
        setPassword(savedPassword);
        setRememberMe(true);
      } catch (error) {
        console.error('Error loading saved credentials:', error);
        localStorage.removeItem('hamim_saved_credentials');
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUsernameError(null);
    setPasswordError(null);
    setIsLoading(true);

    try {
      const credentials: LoginCredentials = {
        username: username.trim(),
        password,
        android_id: generateAndroidId(),
        rememberMe,
      };

      const response = await login(credentials);
      console.log("Login successful:", response);
      
      if (rememberMe) {
        localStorage.setItem('hamim_saved_credentials', JSON.stringify({
          username: username.trim(),
          password: password
        }));
      } else {
        localStorage.removeItem('hamim_saved_credentials');
      }
      
      setShowFullLoading(true);
      
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 500);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred during login";
      
      if (errorMessage.toLowerCase().includes("username") || 
          errorMessage.toLowerCase().includes("not found") ||
          errorMessage.toLowerCase().includes("tidak ditemukan")) {
        setUsernameError("Email / No Handphone yang anda masukkan tidak ditemukan");
      } else if (errorMessage.toLowerCase().includes("password") || 
                 errorMessage.toLowerCase().includes("incorrect") ||
                 errorMessage.toLowerCase().includes("salah")) {
        setPasswordError("Password yang anda masukkan salah");
      } else {
        setPasswordError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setUsernameError(null);
    setPasswordError(null);
    setIsLoading(true);

    try {
      const response = await loginWithGoogle();
      console.log("Google login successful:", response);
    } catch (err) {
      setPasswordError(
        err instanceof Error
          ? err.message
          : "An error occurred during Google login"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {showFullLoading && <PageLoading text="Memuat" />}
      
      <div className="w-full max-w-md">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Log In Akun</h2>
        <p className="text-gray-600">
          Hai, Selamat Datang Admin!{" "}
          <span className="text-[#F8941D] font-semibold">#ADMINHAMIM</span>
        </p>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">{successMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-gray-700 font-medium">
            Email / No Handphone
          </Label>
          <Input
            id="username"
            type="text"
            placeholder="Email / No. Handphone"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setUsernameError(null);
            }}
            className={`h-12 ${
              usernameError 
                ? "border-red-400 focus:border-red-400 focus:ring-red-400" 
                : "border-gray-300 focus:border-[#F8941D] focus:ring-[#F8941D]"
            }`}
            disabled={isLoading}
            required
          />
          {usernameError && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
              {usernameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-gray-700 font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError(null);
              }}
              className={`h-12 pr-12 ${
                passwordError 
                  ? "border-red-400 focus:border-red-400 focus:ring-red-400" 
                  : "border-gray-300 focus:border-[#F8941D] focus:ring-[#F8941D]"
              }`}
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
          {passwordError && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
              {passwordError}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => {
                setRememberMe(checked as boolean);
                if (!checked) {
                  localStorage.removeItem('hamim_saved_credentials');
                }
              }}
            />
            <label
              htmlFor="remember"
              className="text-sm text-gray-700 cursor-pointer"
            >
              Ingat Saya
            </label>
          </div>
          <a
            href="/forgot-password"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Lupa Password
          </a>
        </div>

        <Button
          type="submit"
          className="w-full h-12 bg-[#F8941D] hover:bg-[#E8941D] text-white font-semibold text-base rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="w-4 h-4 rotate-45 bg-white rounded-sm animate-spin"></div>
          ) : (
            "LOGIN"
          )}
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">atau</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleLogin}
          className="w-full h-12 border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-base rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Masuk dengan Google
        </Button>
      </form>
    </div>
    </>
  );
}
