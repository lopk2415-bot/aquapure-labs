import { Star } from 'lucide-react';
import ReviewCard from './ReviewCard';
import { Progress } from '@/components/ui/progress';

export default function ProductReviews({ reviews = [], product }) {
  const avgRating = product?.rating || 0;
  const totalReviews = reviews.length;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-8">Customer Reviews</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl border border-border bg-background sticky top-24">
            <div className="text-center mb-6">
              <p className="text-4xl font-bold text-foreground">{avgRating.toFixed(1)}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(avgRating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-none text-border'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-2">Based on {totalReviews} reviews</p>
            </div>

            <div className="space-y-2.5">
              {ratingCounts.map(({ star, count }) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-3">{star}</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                  <Progress
                    value={totalReviews > 0 ? (count / totalReviews) * 100 : 0}
                    className="h-2 flex-1"
                  />
                  <span className="text-xs text-muted-foreground w-5 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Review List */}
        <div className="lg:col-span-2 space-y-4">
          {reviews.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-border">
              <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
