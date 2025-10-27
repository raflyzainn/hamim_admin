"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      router.push("/forgot-password/sent");
    } catch (err) {
      setEmailError("Email / No Handphone yang anda masukkan tidak ditemukan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Kembali</span>
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Reset Password</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-900 font-medium">
            Masukkan Email / No Handphone Anda
          </Label>
          <Input
            id="email"
            type="text"
            placeholder="Email / No. Handphone"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(null);
            }}
            className={`h-12 ${
              emailError
                ? "border-red-400 focus:border-red-400 focus:ring-red-400"
                : "border-gray-300 focus:border-[#F8941D] focus:ring-[#F8941D]"
            }`}
            disabled={isLoading}
            required
          />
          {emailError && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
              {emailError}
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
              Mengirim...
            </>
          ) : (
            "Selanjutnya"
          )}
        </Button>
      </form>
    </div>
  );
}
