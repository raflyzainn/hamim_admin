"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/common/header";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_FULL_NAME,
  GOOGLE_PLAY_URL,
} from "@/lib/constants";
import { forgotPasswordSubmitEmail, forgotPasswordVerifyCode } from "@/lib/auth";

export default function VerifyCodePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [countdown, setCountdown] = useState(59);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("forgot_password_email");
    if (!storedEmail) {
      router.push("/forgot-password");
      return;
    }
    setEmail(storedEmail);
  }, [router]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleResend = async () => {
    if (!email) return;
    
    setIsResending(true);
    setCodeError(null);
    
    try {
      await forgotPasswordSubmitEmail({ email });
      setCountdown(59);
    } catch (err) {
      setCodeError(err instanceof Error ? err.message : "Gagal mengirim ulang kode");
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    setIsLoading(true);

    try {
      await forgotPasswordVerifyCode({ email, kode: verificationCode });
      
      sessionStorage.setItem("forgot_password_verified", "true");
      
      router.push("/forgot-password/reset");
    } catch (err) {
      setCodeError(err instanceof Error ? err.message : "Kode verifikasi tidak valid");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="relative w-full lg:w-1/2 bg-gradient-to-br from-[#C67610] via-[#D18020] to-[#CC8500] p-8 lg:p-16 flex flex-col justify-center min-h-[50vh] lg:min-h-[calc(100vh-64px)] overflow-hidden">
          <div className="absolute inset-0 bg-black/30 z-0"></div>
          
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
                Masukkan Kode Verifikasi
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Kami telah mengirimkan kode verifikasi ke email <span className="font-semibold">{email}</span>. Silakan masukkan kode tersebut di bawah ini.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="code" className="text-gray-900 font-medium">
                  Kode Verifikasi
                </Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="Masukkan kode verifikasi"
                  value={verificationCode}
                  onChange={(e) => {
                    setVerificationCode(e.target.value);
                    setCodeError(null);
                  }}
                  className={`h-12 ${
                    codeError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400"
                      : "border-gray-300 focus:border-[#F8941D] focus:ring-[#F8941D]"
                  }`}
                  disabled={isLoading}
                  required
                />
                {codeError && (
                  <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
                    {codeError}
                  </p>
                )}
              </div>

              <div className="text-center">
                {countdown > 0 ? (
                  <p className="text-gray-700">
                    Kirim ulang dalam{" "}
                    <span className="text-[#F8941D] font-semibold">
                      {countdown.toString().padStart(2, "0")}
                    </span>{" "}
                    detik
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-[#F8941D] font-semibold hover:text-[#E8841D] transition-colors disabled:opacity-50"
                  >
                    {isResending ? "Mengirim..." : "Kirim Ulang"}
                  </button>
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
                    Memverifikasi...
                  </>
                ) : (
                  "Verifikasi"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
