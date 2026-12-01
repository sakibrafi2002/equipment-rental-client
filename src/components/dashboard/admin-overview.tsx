"use client";

import { useEffect, useState } from "react";
import {
  Boxes,
  CalendarCheck,
  CircleCheck,
  Clock,
  DollarSign,
  Users,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatMoney, formatMonth } from "@/lib/pricing";
import {
  ChartCard,
  MonthlyBarChart,
  MonthlyLineChart,
  StatusDonut,
} from "@/components/dashboard/charts";
import OverviewSkeleton from "@/components/dashboard/overview-skeleton";
import StatCard from "@/components/dashboard/stat-card";

interface AdminAnalytics {
  totals: {
    totalUsers: number;
    totalEquipment: number;
    totalBookings: number;
    pendingApprovals: number;
    completedRentals: number;
    totalRevenue: number;
  };
  monthly: { month: string; bookings: number; revenue: number }[];
  equipmentByStatus: { pending: number; approved: number; rejected: number };
  usersByRole: { customer: number; owner: number; admin: number };
}

export default function AdminOverview() {
  const [data, setData] = useState<AdminAnalytics | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch("/api/analytics/admin");
        if (!response.ok) throw new Error("Request failed");
        const result: AdminAnalytics = await response.json();
        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load the analytics. Please refresh the page.
      </div>
    );
  }

  if (!data) {
    return <OverviewSkeleton cards={6} charts={4} />;
  }

  const { totals, monthly, equipmentByStatus, usersByRole } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={String(totals.totalUsers)} icon={Users} />
        <StatCard label="Total equipment" value={String(totals.totalEquipment)} icon={Boxes} />
        <StatCard label="Total bookings" value={String(totals.totalBookings)} icon={CalendarCheck} />
        <StatCard label="Pending approvals" value={String(totals.pendingApprovals)} icon={Clock} />
        <StatCard label="Completed rentals" value={String(totals.completedRentals)} icon={CircleCheck} />
        <StatCard label="Total revenue" value={formatMoney(totals.totalRevenue)} icon={DollarSign} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly bookings" description="Paid bookings in the last 6 months">
          <MonthlyBarChart
            name="Bookings"
            color="var(--chart-1)"
            data={monthly.map((point) => ({
              label: formatMonth(point.month),
              value: point.bookings,
            }))}
          />
        </ChartCard>

        <ChartCard title="Monthly revenue" description="Payments received in the last 6 months (USD)">
          <MonthlyLineChart
            name="Revenue"
            color="var(--chart-2)"
            prefix="$"
            data={monthly.map((point) => ({
              label: formatMonth(point.month),
              value: point.revenue,
            }))}
          />
        </ChartCard>

        <ChartCard title="Equipment by status" description="How listings are distributed">
          <StatusDonut
            items={[
              { key: "approved", label: "Approved", value: equipmentByStatus.approved, color: "var(--chart-3)" },
              { key: "pending", label: "Pending", value: equipmentByStatus.pending, color: "var(--chart-1)" },
              { key: "rejected", label: "Rejected", value: equipmentByStatus.rejected, color: "var(--chart-5)" },
            ]}
          />
        </ChartCard>

        <ChartCard title="Users by role" description="Who is on the platform">
          <StatusDonut
            items={[
              { key: "customer", label: "Customers", value: usersByRole.customer, color: "var(--chart-2)" },
              { key: "owner", label: "Owners", value: usersByRole.owner, color: "var(--chart-1)" },
              { key: "admin", label: "Admins", value: usersByRole.admin, color: "var(--chart-4)" },
            ]}
          />
        </ChartCard>
      </div>
    </div>
  );
}