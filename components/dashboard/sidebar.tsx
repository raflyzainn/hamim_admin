"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderKanban,
  Image as ImageIcon,
  Users,
  Wrench,
  Calendar,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface MenuItem {
  title: string;
  icon: React.ReactNode;
  href?: string;
  children?: { title: string; href: string }[];
}

const menuItems: MenuItem[] = [
  {
    title: "Ringkasan",
    icon: <LayoutDashboard className="w-5 h-5" />,
    children: [
      { title: "Dashboard", href: "/dashboard" },
      { title: "Statistik", href: "/dashboard/statistik" },
    ],
  },
  {
    title: "Content Management",
    icon: <FolderKanban className="w-5 h-5" />,
    children: [
      { title: "Banner", href: "/dashboard/banner" },
      { title: "Challenge", href: "/dashboard/challenge" },
      { title: "E-Couse", href: "/dashboard/e-couse" },
      { title: "Juz", href: "/dashboard/juz" },
      { title: "Kode Aktivasi", href: "/dashboard/kode-aktivasi" },
      { title: "Mushaf", href: "/dashboard/mushaf" },
      { title: "Royalty", href: "/dashboard/royalty" },
      { title: "Surat Al Qur'an", href: "/dashboard/surat-al-quran" },
      { title: "Transaksi", href: "/dashboard/transaksi" },
    ],
  },
  {
    title: "User",
    icon: <Users className="w-5 h-5" />,
    children: [
      { title: "Kelola Akun", href: "/dashboard/kelola-akun" },
      { title: "User", href: "/dashboard/user" },
    ],
  },
  {
    title: "Maintenance",
    icon: <Wrench className="w-5 h-5" />,
    children: [
      { title: "Troubleshoot", href: "/dashboard/troubleshoot" },
      { title: "Version App", href: "/dashboard/version-app" },
    ],
  },
  {
    title: "Kegiatan",
    icon: <Calendar className="w-5 h-5" />,
    children: [
      { title: "Event", href: "/dashboard/event" },
      { title: "Ziswaf", href: "/dashboard/ziswaf" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>(["Ringkasan"]);

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => (
          <div key={item.title}>
            <button
              onClick={() => toggleMenu(item.title)}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.title}</span>
              </div>
              {item.children && (
                <span>
                  {openMenus.includes(item.title) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </span>
              )}
            </button>

            {item.children && openMenus.includes(item.title) && (
              <div className="ml-8 mt-1 space-y-1">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      "block px-3 py-2 text-sm rounded-md transition-colors",
                      pathname === child.href
                        ? "bg-gray-900 text-white font-medium"
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
