export interface ReviewItem {
  _id: string;
  customerName: string;
  customerImage: string | null;
  rating: number;
  comment: string;
  createdAt: string;
}