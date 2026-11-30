export type EquipmentStatus = "pending" | "approved" | "rejected";
export type RentalType = "Daily" | "Weekly" | "Monthly";

export interface EquipmentItem {
  _id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  condition: string;
  brand: string;
  model: string;
  image: string;
  rentalTerms: string;
  status: EquipmentStatus;
  owner: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  };
  createdAt: string;
}


export interface EquipmentListResponse {
  items: EquipmentItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}


export interface EquipmentPayload {
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  condition: string;
  brand: string;
  model: string;
  image: string;
  rentalTerms: string;
}