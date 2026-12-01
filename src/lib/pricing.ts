import type { RentalType } from "@/types/equipment";

const DAY_MS = 24 * 60 * 60 * 1000;

export interface BillingEstimate {
  days: number;
  units: number;
  total: number;
}

// Same rule as the server: both days count, and periods round up
export function estimateBilling(
  rentalType: RentalType,
  rentalPrice: number,
  quantity: number,
  startDate: string,
  endDate: string
): BillingEstimate | null {
  if (!startDate || !endDate) return null;
  if (!Number.isInteger(quantity) || quantity < 1) return null;

  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  const end = new Date(`${endDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null;

  const days = Math.round((end - start) / DAY_MS) + 1;
  const units =
    rentalType === "Weekly"
      ? Math.ceil(days / 7)
      : rentalType === "Monthly"
        ? Math.ceil(days / 30)
        : days;
  const total = Math.round(rentalPrice * units * quantity * 100) / 100;

  return { days, units, total };
}

export function formatMoney(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    dateStyle: "medium",
  });
}

export function countDays(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  const end = new Date(`${endDate}T00:00:00Z`).getTime();
  return Math.round((end - start) / DAY_MS) + 1;
}

// "2026-11" becomes "Nov 26"
export function formatMonth(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  });
}