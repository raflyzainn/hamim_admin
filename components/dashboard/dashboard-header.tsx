"use client";

import { Logo } from "@/components/common/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { logout } from "@/lib/auth";

interface DashboardHeaderProps {
  userName?: string;
  userRole?: string;
}

export function DashboardHeader({
  userName,
  userRole = "Administrator",
}: DashboardHeaderProps) {
  const { user } = useAuth();
  
  const displayName = userName || user?.nama || "Admin";
  
  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="h-16 bg-white shadow-[0_4px_16px_-2px_rgba(0,0,0,0.2)]">
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <Logo />

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors outline-none">
            <span className="text-sm font-medium text-gray-700">{displayName}</span>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder-avatar.jpg" alt={displayName} />
              <AvatarFallback className="bg-[#F8941D] text-white text-xs">
                {displayName.split(" ")[0][0]}
                {displayName.split(" ")[1]?.[0] || ""}
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4 text-gray-500" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4 text-gray-500" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="text-gray-700 cursor-pointer"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4 text-gray-500" />
              <span>Log Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
