"use client";

import { useEffect, useState } from "react";
import { Boxes, CircleCheck, Clock, DollarSign } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatMoney, formatMonth } from "@/lib/pricing";
import {
  ChartCard,
  MonthlyBarChart,
  StatusDonut,
} from "@/components/dashboard/charts";
import OverviewSkeleton from "@/components/dashboard/overview-skeleton";
import StatCard from "@/components/dashboard/stat-card";

interface OwnerAnalytics {
  totals: {
    totalListedEquipment: number;
    completedRentals: number;
    activeRentals: number;
    totalEarnings: number;
  };
  monthly: { month: string; earnings: number }[];
  equipmentByStatus: { pending: number; approved: number; rejected: number };
}

export default function OwnerOverview() {
  const [data, setData] = useState<OwnerAnalytics | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch("/api/analytics/owner");
        if (!response.ok) throw new Error("Request failed");
        const result: OwnerAnalytics = await response.json();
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
        We could not load your analytics. Please refresh the page.
      </div>
    );
  }

  if (!data) {
    return <OverviewSkeleton cards={4} charts={2} />;
  }

  const { totals, monthly, equipmentByStatus } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Listed equipment"
          value={String(totals.totalListedEquipment)}
          icon={Boxes}
        />
        <StatCard
          label="Completed rentals"
          value={String(totals.completedRentals)}
          icon={CircleCheck}
        />
        <StatCard
          label="Active rentals"
          value={String(totals.activeRentals)}
          icon={Clock}
        />
        <StatCard
          label="Total earnings"
          value={formatMoney(totals.totalEarnings)}
          icon={DollarSign}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly earnings" description="Payments received in the last 6 months (USD)">
          <MonthlyBarChart
            name="Earnings"
            color="var(--chart-1)"
            prefix="$"
            data={monthly.map((point) => ({
              label: formatMonth(point.month),
              value: point.earnings,
            }))}
          />
        </ChartCard>

        <ChartCard title="My equipment by status" description="How your listings are doing">
          <StatusDonut
            items={[
              { key: "approved", label: "Approved", value: equipmentByStatus.approved, color: "var(--chart-3)" },
              { key: "pending", label: "Pending", value: equipmentByStatus.pending, color: "var(--chart-1)" },
              { key: "rejected", label: "Rejected", value: equipmentByStatus.rejected, color: "var(--chart-5)" },
            ]}
          />
        </ChartCard>
      </div>
    </div>
  );
}