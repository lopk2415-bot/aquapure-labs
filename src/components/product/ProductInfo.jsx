import { useState } from 'react';
import { Star, ShoppingCart, Truck, Shield, RotateCcw, Minus, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function ProductInfo({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Category */}
      <p className="text-accent text-sm font-semibold tracking-wider uppercase">
        {product.category?.replace('_', ' ')}
      </p>

      {/* Title */}
      <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground leading-tight">
        {product.name}
      </h1>

      {/* Rating */}
      {product.rating && (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-none text-border'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product.rating} ({product.review_count || 0} reviews)
          </span>
        </div>
      )}

      {/* Price */}
      <div className="flex items-baseline gap-3 pt-2">
        <span className="text-3xl font-bold text-foreground">${product.price?.toFixed(2)}</span>
        {product.compare_at_price && product.compare_at_price > product.price && (
          <span className="text-lg text-muted-foreground line-through">
            ${product.compare_at_price.toFixed(2)}
          </span>
        )}
        <span className="text-sm text-muted-foreground">USD</span>
      </div>

      <div className="h-px bg-border" />

      {/* Notices */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">【The price includes tax and shipping】</p>
        <p className="text-sm font-medium text-foreground">【Returns and Exchanges Accepted】</p>
      </div>

      {/* Quantity */}
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Quantity</label>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-11 h-11 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="w-16 h-11 rounded-xl border border-border flex items-center justify-center font-medium">
            {quantity}
          </div>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-11 h-11 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <Button
        onClick={handleAddToCart}
        size="lg"
        className={`w-full h-14 rounded-xl font-semibold text-base gap-2 transition-all ${
          added
            ? 'bg-green-500 hover:bg-green-500 text-white'
            : 'bg-accent text-accent-foreground hover:bg-accent/90'
        }`}
      >
        {added ? (
          <>
            <Check className="w-5 h-5" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" />
            Add to Cart · ${(product.price * quantity).toFixed(2)}
          </>
        )}
      </Button>

      {/* Shipping Info */}
      <div className="p-4 rounded-2xl border border-border bg-secondary/30 space-y-3">
        <div className="flex items-center gap-3">
          <Truck className="w-5 h-5 text-accent shrink-0" />
          <div>
            <p className="text-sm font-medium">Free Shipping to United States</p>
            <p className="text-xs text-muted-foreground">Delivery in 3-5 business days</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-accent shrink-0" />
          <p className="text-sm">Secure checkout with credit card protection</p>
        </div>
        <div className="flex items-center gap-3">
          <RotateCcw className="w-5 h-5 text-accent shrink-0" />
          <p className="text-sm">30-day hassle-free returns</p>
        </div>
      </div>

      {/* Features */}
      {product.features && product.features.length > 0 && (
        <div className="space-y-4 pt-4">
          {product.features.map((feature, i) => (
            <div key={i}>
              <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
