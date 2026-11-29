import ReviewCard from "@/components/review-card";
import Reveal from "@/components/motion/reveal";
import { getReviews } from "@/lib/reviews-api";
import type { ReviewItem } from "@/types/review";

export default async function Reviews() {
  let reviews: ReviewItem[];

  try {
    reviews = await getReviews();
  } catch {
    return (
      <p className="text-center text-muted-foreground">
        We could not load the reviews right now. Please try again soon.
      </p>
    );
  }

  if (reviews.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        No reviews yet. Be the first to rent and share your experience.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review, index) => (
        <Reveal key={review._id} delay={index * 0.08} className="h-full">
          <ReviewCard review={review} />
        </Reveal>
      ))}
    </div>
  );
}