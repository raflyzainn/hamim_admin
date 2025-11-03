"use client";

import * as React from "react";
import {
  Calendar,
  ChevronDown,
  FolderKanban,
  LayoutDashboard,
  Users,
  Wrench,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const menuData = [
  {
    title: "Ringkasan",
    icon: LayoutDashboard,
    items: [
      { title: "Dashboard", url: "/dashboard" },
      { title: "Statistik", url: "/dashboard/statistik" },
    ],
  },
  {
    title: "Content Management",
    icon: FolderKanban,
    items: [
      { title: "Banner", url: "/dashboard/banner" },
      { title: "Challenge", url: "/dashboard/challenge" },
      { title: "E-Couse", url: "/dashboard/e-couse" },
      { title: "Juz", url: "/dashboard/juz" },
      { title: "Kode Aktivasi", url: "/dashboard/kode-aktivasi" },
      { title: "Mushaf", url: "/dashboard/mushaf" },
      { title: "Royalty", url: "/dashboard/royalty" },
      { title: "Surat Al Qur'an", url: "/dashboard/surat-al-quran" },
      { title: "Transaksi", url: "/dashboard/transaksi" },
    ],
  },
  {
    title: "User",
    icon: Users,
    items: [
      { title: "Kelola Akun", url: "/dashboard/kelola-akun" },
      { title: "User", url: "/dashboard/user" },
    ],
  },
  {
    title: "Maintenance",
    icon: Wrench,
    items: [
      { title: "Troubleshoot", url: "/dashboard/troubleshoot" },
      { title: "Version App", url: "/dashboard/version-app" },
    ],
  },
  {
    title: "Kegiatan",
    icon: Calendar,
    items: [
      { title: "Event", url: "/dashboard/event" },
      { title: "Ziswaf", url: "/dashboard/ziswaf" },
    ],
  },
];

export function AppSidebar() {
  const [openSections, setOpenSections] = React.useState<string[]>(["Ringkasan"]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <Sidebar className="top-16 h-[calc(100vh-4rem)] overflow-hidden">
      <SidebarContent className="overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuData.map((section) => (
                <Collapsible
                  key={section.title}
                  open={openSections.includes(section.title)}
                  onOpenChange={() => toggleSection(section.title)}
                  className="mb-1"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton className="font-semibold text-gray-900 hover:bg-gray-100 text-sm w-full">
                        <section.icon className="w-4 h-4" />
                        <span className="flex-1 text-left">{section.title}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            openSections.includes(section.title) ? "rotate-180" : ""
                          }`}
                        />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                  </SidebarMenuItem>
                  
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {section.items.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild className="text-sm">
                            <a href={item.url}>
                              <span>{item.title}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
