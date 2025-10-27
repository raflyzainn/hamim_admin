"use client";

import { usePathname } from "next/navigation";
import { AuthLayout } from "./auth-layout";
import { DashboardLayout } from "./dashboard-layout";

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) {
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  if (pathname === "/" || pathname?.startsWith("/forgot-password")) {
    return <AuthLayout>{children}</AuthLayout>;
  }

  return <>{children}</>;
}
