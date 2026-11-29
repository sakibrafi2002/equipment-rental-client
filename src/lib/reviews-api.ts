import type { ReviewItem } from "@/types/review";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getReviews(): Promise<ReviewItem[]> {
  const response = await fetch(`${API_URL}/api/reviews`);
  if (!response.ok) {
    throw new Error("Failed to load reviews");
  }
  return response.json();
}