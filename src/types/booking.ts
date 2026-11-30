import type { RentalType } from "@/types/equipment";

export interface BookingItem {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  owner: { name: string; email: string };
  customer: { name: string; email: string };
  startDate: string;
  endDate: string;
  quantity: number;
  rentalType: RentalType;
  unitPrice: number;
  billingUnits: number;
  totalAmount: number;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
  paymentStatus: "unpaid" | "paid";
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
  paidAt: string | null;
}