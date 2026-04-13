import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import ProductCard from '../components/product/ProductCard';
import { Button } from '@/components/ui/button';

const categories = [
  { value: 'all', label: 'All Products' },
  { value: 'chlorine_tablets', label: 'Chlorine Tablets' },
  { value: 'pool_shock', label: 'Pool Shock' },
  { value: 'test_strips', label: 'Test Strips' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'algaecide', label: 'Algaecide' },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    async function load() {
      setLoading(true);
      let data;
      if (activeCategory === 'all') {
        data = await base44.entities.Product.list('-created_date', 50);
      } else {
        data = await base44.entities.Product.filter({ category: activeCategory }, '-created_date', 50);
      }
      setProducts(data);
      setLoading(false);
    }
    load();
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Shop</p>
        <h1 className="font-display text-3xl lg:text-5xl font-bold text-foreground">
          Premium Pool Chemicals
        </h1>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          Scientific-grade formulas for crystal-clear water. Free shipping on all orders.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={activeCategory === cat.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(cat.value)}
            className={`rounded-full ${
              activeCategory === cat.value
                ? 'bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl bg-secondary animate-pulse h-96" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
