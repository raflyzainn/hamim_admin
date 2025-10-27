"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ResetLinkSentPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(59);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleResend = () => {
    // TODO: Resend email logic
    setCountdown(59);
  };

  const handleContinue = () => {
    router.push("/forgot-password/reset");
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
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Link sudah dikirimkan
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Buka email anda, klik link yang sudah diberikan untuk merubah password.
        </p>
      </div>

      <div className="mb-8 text-center">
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
            onClick={handleResend}
            className="text-[#F8941D] font-semibold hover:text-[#E8841D] transition-colors"
          >
            Kirim Ulang
          </button>
        )}
      </div>

      <Button
        onClick={handleContinue}
        className="w-full h-12 bg-[#F8941D] hover:bg-[#E8841D] text-white font-semibold text-base rounded-lg transition-colors"
      >
        Kembali
      </Button>
    </div>
  );
}
