"use client";

import { useRequireAuth } from "@/hooks/use-auth";
import { Building2, Ticket, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageLoading } from "@/components/ui/loading";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

const chartData = [
  { month: "Januari", user: 110, transaksi: 80, voucher: 50 },
  { month: "Februari", user: 75, transaksi: 95, voucher: 30 },
  { month: "Maret", user: 360, transaksi: 190, voucher: 95 },
  { month: "April", user: 125, transaksi: 100, voucher: 30 },
  { month: "Mei", user: 155, transaksi: 105, voucher: 100 },
  { month: "Juni", user: 125, transaksi: 100, voucher: 30 },
  { month: "Juli", user: 105, transaksi: 105, voucher: 15 },
  { month: "Agustus", user: 110, transaksi: 115, voucher: 65 },
  { month: "September", user: 210, transaksi: 105, voucher: 70 },
  { month: "Oktober", user: 185, transaksi: 115, voucher: 85 },
  { month: "November", user: 140, transaksi: 120, voucher: 85 },
  { month: "Desember", user: 145, transaksi: 120, voucher: 25 },
];

const chartConfig = {
  user: {
    label: "Jumlah User",
    color: "hsl(var(--chart-1))",
  },
  transaksi: {
    label: "Jumlah Transaksi",
    color: "hsl(var(--chart-2))",
  },
  voucher: {
    label: "Jumlah Aktivasi Voucher",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const { user, loading } = useRequireAuth();

  if (loading) {
    return <PageLoading text="Memuat" />;
  }

  if (!user) {
    return null; 
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      
      <SidebarProvider>
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 bg-gray-50">
            <div className="flex-1 space-y-6 p-8">
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard
                  title="Total Pendapatan / Tahun"
                  value="Rp.17.144.000"
                  subtitle="2025"
                  icon={Building2}
                  iconColor="text-green-600"
                  iconBgColor="bg-green-50"
                />
                <StatCard
                  title="Kode Aktivasi"
                  value="63.123"
                  subtitle="Tersedia"
                  icon={Ticket}
                  iconColor="text-yellow-600"
                  iconBgColor="bg-yellow-50"
                />
                <StatCard
                  title="Total User"
                  value="50.050"
                  subtitle="Keseluruhan"
                  icon={Users}
                  iconColor="text-blue-600"
                  iconBgColor="bg-blue-50"
                />
              </div>

              <div className="grid gap-4 lg:grid-cols-7">
                <Card className="lg:col-span-5">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Statistik User Hamim Dalam Satu Tahun</CardTitle>
                      <Select defaultValue="2024">
                        <SelectTrigger className="w-[120px]">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2023">2023</SelectItem>
                          <SelectItem value="2022">2022</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                      <AreaChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                          left: 12,
                          right: 12,
                        }}
                      >
                        <CartesianGrid vertical={false} />
                        <XAxis
                          dataKey="month"
                          tickLine={false}
                          axisLine={false}
                          tickMargin={8}
                          tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <defs>
                          <linearGradient id="fillUser" x1="0" y1="0" x2="0" y2="1">
                            <stop
                              offset="5%"
                              stopColor="var(--color-user)"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="var(--color-user)"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                          <linearGradient id="fillTransaksi" x1="0" y1="0" x2="0" y2="1">
                            <stop
                              offset="5%"
                              stopColor="var(--color-transaksi)"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="var(--color-transaksi)"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                          <linearGradient id="fillVoucher" x1="0" y1="0" x2="0" y2="1">
                            <stop
                              offset="5%"
                              stopColor="var(--color-voucher)"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="var(--color-voucher)"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <Area
                          dataKey="voucher"
                          type="natural"
                          fill="url(#fillVoucher)"
                          fillOpacity={0.4}
                          stroke="var(--color-voucher)"
                          stackId="a"
                        />
                        <Area
                          dataKey="transaksi"
                          type="natural"
                          fill="url(#fillTransaksi)"
                          fillOpacity={0.4}
                          stroke="var(--color-transaksi)"
                          stackId="a"
                        />
                        <Area
                          dataKey="user"
                          type="natural"
                          fill="url(#fillUser)"
                          fillOpacity={0.4}
                          stroke="var(--color-user)"
                          stackId="a"
                        />
                      </AreaChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>User Hamim Dalam 7 Hari Terakhir</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="text-4xl font-bold">127</div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                        User Baru
                      </p>
                    </div>
                    <div className="pt-6 border-t">
                      <CardTitle className="text-base mb-3">User Hamim Hari Ini</CardTitle>
                      <div className="text-4xl font-bold">12</div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                        User Baru
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
