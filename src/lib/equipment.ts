import type { RentalType } from "@/types/equipment";

const UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

export function formatPrice(price: number, rentalType: RentalType): string {
  return `$${price.toLocaleString("en-US")} / ${UNIT[rentalType]}`;
}