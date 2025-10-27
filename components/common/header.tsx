"use client";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onLoginClick?: () => void;
}

export function Header({ onLoginClick }: HeaderProps) {
  return (
    <header className="w-full bg-white shadow-[0_4px_16px_-2px_rgba(0,0,0,0.2)]">
      <div className="container mx-auto px-8 py-3 flex items-center justify-between">
        <Logo />

        <Button
          onClick={onLoginClick}
          className="bg-[#F8941D] hover:bg-[#E8841D] text-white px-8 py-2 rounded-full font-semibold transition-colors"
        >
          Masuk
        </Button>
      </div>
    </header>
  );
}
