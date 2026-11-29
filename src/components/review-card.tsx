import { Star } from "lucide-react";
import { getInitials } from "@/lib/utils";
import type { ReviewItem } from "@/types/review";
import { Card, CardContent } from "@/components/ui/card";

export default function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col gap-4">
        <div
          className="flex items-center gap-1"
          role="img"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={
                index < review.rating
                  ? "h-5 w-5 fill-primary text-primary"
                  : "h-5 w-5 text-muted-foreground/40"
              }
            />
          ))}
        </div>

        <p className="flex-1 text-muted-foreground">
          &ldquo;{review.comment}&rdquo;
        </p>

        <div className="flex items-center gap-3">
          {review.customerImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={review.customerImage}
              alt={review.customerName}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
              {getInitials(review.customerName)}
            </span>
          )}
          <div>
            <p className="font-semibold">{review.customerName}</p>
            <p className="text-sm text-muted-foreground">
              Rated {review.rating} out of 5
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}