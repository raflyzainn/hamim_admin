"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/common/header";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_FULL_NAME,
  GOOGLE_PLAY_URL,
} from "@/lib/constants";
import { forgotPasswordReset } from "@/lib/auth";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  useEffect(() => {
    const verified = sessionStorage.getItem("forgot_password_verified");
    const storedEmail = sessionStorage.getItem("forgot_password_email");
    
    if (!verified || !storedEmail) {
      router.push("/forgot-password");
      return;
    }
    
    setEmail(storedEmail);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setConfirmPasswordError(null);

    if (password.length < 8) {
      setPasswordError("Password minimal 8 karakter dan maksimal 15 karakter termasuk nomor dan huruf kapital");
      return;
    }

    if (password.length > 15) {
      setPasswordError("Password minimal 8 karakter dan maksimal 15 karakter termasuk nomor dan huruf kapital");
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Password tidak cocok");
      return;
    }

    setIsLoading(true);

    try {
      await forgotPasswordReset({ email, password });
      
      sessionStorage.removeItem("forgot_password_email");
      sessionStorage.removeItem("forgot_password_verified");
      
      router.push("/?reset=success");
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Terjadi kesalahan, silakan coba lagi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="relative w-full lg:w-1/2 bg-gradient-to-br from-[#C67610] via-[#D18020] to-[#CC8500] p-8 lg:p-16 flex flex-col justify-center min-h-[50vh] lg:min-h-[calc(100vh-64px)] overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          
          <div className="relative z-10 flex flex-col justify-center items-start space-y-6 lg:space-y-8 max-w-xl">
            <div>
              <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-bold mb-3 lg:mb-4 tracking-tight">
                {BRAND_NAME}
              </h1>
              <p className="text-white text-base sm:text-lg lg:text-xl font-light tracking-wide">
                {BRAND_FULL_NAME}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <p className="text-white text-base sm:text-lg font-medium">Download App</p>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-transform hover:scale-105"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-12 sm:h-14 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-full lg:w-2/3 pointer-events-none">
            <div className="relative h-full flex items-center justify-end pr-8 lg:pr-12">
              <Image
                src="/login page/iPhone 16.png"
                alt="HAMIM App Preview"
                width={500}
                height={700}
                className="object-contain h-[55%] lg:h-[70%] w-auto opacity-80 lg:opacity-100"
                priority
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-md">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-8 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Kembali</span>
            </button>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Buat Password Baru
              </h2>
              <p className="text-gray-600">
                Buat password baru untuk merubah password lama anda
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-900 font-medium">
                  Password Baru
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-500">
                  Password minimal 8 karakter dan maksimal 15 karakter termasuk nomor dan huruf
                  kapital
                </p>
                {passwordError && (
                  <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-900 font-medium">
                  Konfirmasi Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setConfirmPasswordError(null);
                    }}
                    className={`h-12 pr-12 ${
                      confirmPasswordError
                        ? "border-red-400 focus:border-red-400 focus:ring-red-400"
                        : "border-gray-300 focus:border-[#F8941D] focus:ring-[#F8941D]"
                    }`}
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {confirmPasswordError && (
                  <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
                    {confirmPasswordError}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-[#F8941D] hover:bg-[#E8841D] text-white font-semibold text-base rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Mengonfirmasi...
                  </>
                ) : (
                  "Konfirmasi"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
