import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function ProductCard({ product }) {
  const image = product.images?.[0] || '';

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="rounded-2xl border border-border bg-background overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-accent/30 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-secondary">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          {/* Caustic overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badge */}
          {product.featured && (
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
              Best Seller
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {product.category?.replace('_', ' ')}
          </p>
          <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
          {product.short_description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.short_description}</p>
          )}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-foreground">${product.price?.toFixed(2)}</span>
              {product.compare_at_price && product.compare_at_price > product.price && (
                <span className="text-sm text-muted-foreground line-through">${product.compare_at_price.toFixed(2)}</span>
              )}
            </div>
            {product.rating && (
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-medium text-muted-foreground">{product.rating}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
