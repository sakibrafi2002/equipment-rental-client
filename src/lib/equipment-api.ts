import type { EquipmentItem, EquipmentListResponse } from "@/types/equipment";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getFeaturedEquipment(): Promise<EquipmentItem[]> {
  const response = await fetch(`${API_URL}/api/equipment/featured`);
  if (!response.ok) {
    throw new Error("Failed to load featured equipment");
  }
  return response.json();
}

export async function getEquipmentList(
  query: URLSearchParams
): Promise<EquipmentListResponse> {
  const response = await fetch(`${API_URL}/api/equipment?${query.toString()}`);
  if (!response.ok) {
    throw new Error("Failed to load equipment");
  }
  return response.json();
}