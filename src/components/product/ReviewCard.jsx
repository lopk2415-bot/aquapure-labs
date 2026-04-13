import { Star, CheckCircle } from 'lucide-react';
import moment from 'moment';

export default function ReviewCard({ review }) {
  return (
    <div className="p-5 rounded-2xl border border-border bg-background">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{review.author}</span>
            {review.verified && (
              <span className="flex items-center gap-1 text-xs text-accent">
                <CheckCircle className="w-3 h-3" />
                Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= review.rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-none text-border'
                }`}
              />
            ))}
          </div>
        </div>
        <span className="text-xs text-muted-foreground">
          {moment(review.created_date).format('MMM D, YYYY')}
        </span>
      </div>
      {review.content && (
        <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
      )}
    </div>
  );
}
