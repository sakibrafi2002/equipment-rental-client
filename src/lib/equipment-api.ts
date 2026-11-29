import type { EquipmentItem } from "@/types/equipment";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getFeaturedEquipment(): Promise<EquipmentItem[]> {
  const response = await fetch(`${API_URL}/api/equipment/featured`);
  if (!response.ok) {
    throw new Error("Failed to load featured equipment");
  }
  return response.json();
}