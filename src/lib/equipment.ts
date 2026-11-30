import type { RentalType } from "@/types/equipment";

export const CATEGORIES = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
] as const;

export const RENTAL_TYPES: readonly RentalType[] = ["Daily", "Weekly", "Monthly"];

export const UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

export function formatPrice(price: number, rentalType: RentalType): string {
  return `$${price.toLocaleString("en-US")} / ${UNIT[rentalType]}`;
}

export const CONDITIONS = ["New", "Like New", "Excellent", "Good", "Fair"] as const;