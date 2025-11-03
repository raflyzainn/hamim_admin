"use client";

import { cn } from "@/lib/utils";

interface LoadingProps {
  className?: string;
  text?: string;
  size?: "sm" | "md" | "lg";
}

export function Loading({
  className,
  text = "Memuat...",
  size = "md",
}: LoadingProps) {
  const diamondSize = { 
    sm: "w-16 h-16", 
    md: "w-24 h-24", 
    lg: "w-32 h-32" 
  };
  
  const textSize = { 
    sm: "text-lg", 
    md: "text-2xl", 
    lg: "text-3xl" 
  };

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-8", className)}>
      <div className="relative">
        <div
          className={cn(
            diamondSize[size],
            "rotate-45 rounded-lg bg-gradient-to-br from-[#F18533] via-[#FFA000] to-[#F18533]",
            "shadow-lg"
          )}
          style={{
            animation: "pulse-scale 1.5s ease-in-out infinite",
          }}
        >
          <div className="absolute inset-4 grid grid-cols-2 gap-1">
            <div className="bg-white rounded-tl-md opacity-30"></div>
            <div className="bg-white rounded-tr-md opacity-20"></div>
            <div className="bg-white rounded-bl-md opacity-20"></div>
            <div className="bg-white rounded-br-md opacity-30"></div>
          </div>
        </div>
      </div>

      <p className={cn("font-semibold text-[#F18533]", textSize[size])}>
        {text}
      </p>

      <style jsx>{`
        @keyframes pulse-scale {
          0%, 100% {
            transform: rotate(45deg) scale(1);
          }
          50% {
            transform: rotate(45deg) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}

export function LoadingOverlay({
  text = "Memuat...",
  size = "lg",
}: Omit<LoadingProps, "className">) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-12 shadow-2xl">
        <Loading text={text} size={size} />
      </div>
    </div>
  );
}

export function PageLoading({ text = "Memuat" }: { text?: string }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-12 shadow-2xl">
        <Loading text={text} size="md" />
      </div>
    </div>
  );
}
