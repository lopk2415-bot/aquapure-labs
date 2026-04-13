import { X, Minus, Plus, ShoppingBag, Trash2, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function CartSidebar({ open, onClose, items = [], onUpdateCart, onRemoveFromCart }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalWeight = items.reduce((sum, item) => sum + item.quantity * 50, 0);
  const gallonsCovered = totalWeight * 1000;

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background/95 backdrop-blur-xl z-50 shadow-2xl animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-foreground" />
            <h2 className="font-display text-lg font-semibold">Your Cart</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-secondary transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                <Droplets className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm">Your cart is empty</p>
              <Button onClick={onClose} className="mt-4" variant="outline" size="sm">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product_id} className="flex gap-4 p-3 rounded-xl bg-secondary/50">
                  {item.image && (
                    <img src={item.image} alt={item.product_name} className="w-20 h-20 rounded-lg object-cover" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.product_name}</h4>
                    <p className="text-accent font-semibold text-sm mt-1">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateCart(item.product_id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-background flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCart(item.product_id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-background flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onRemoveFromCart(item.product_id)}
                        className="ml-auto p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-border space-y-4">
            {/* Pool Coverage Impact */}
            <div className="p-3 rounded-xl bg-accent/5 border border-accent/20">
              <div className="flex items-center gap-2 mb-1">
                <Droplets className="w-4 h-4 text-accent" />
                <span className="text-xs font-medium text-accent">Pool Coverage Impact</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Your cart treats up to <span className="font-semibold text-foreground">{gallonsCovered.toLocaleString()} gallons</span> of water
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="text-lg font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Tax & shipping included</p>
            <Link to="/shop" onClick={onClose}>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 rounded-xl">
                Checkout · ${subtotal.toFixed(2)}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
