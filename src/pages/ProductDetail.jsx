import { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import ImageGallery from '../components/product/ImageGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductSpecs from '../components/product/ProductSpecs';
import ProductReviews from '../components/product/ProductReviews';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useOutletContext();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [productData, reviewData] = await Promise.all([
        base44.entities.Product.filter({ id }, '-created_date', 1),
        base44.entities.Review.filter({ product_id: id }, '-created_date', 50),
      ]);
      if (productData.length > 0) setProduct(productData[0]);
      setReviews(reviewData);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl bg-secondary animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 bg-secondary animate-pulse rounded-lg" />
            <div className="h-6 w-1/2 bg-secondary animate-pulse rounded-lg" />
            <div className="h-32 bg-secondary animate-pulse rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <p className="text-muted-foreground mt-2">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Gallery - Sticky on desktop */}
        <div className="lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
          <ImageGallery images={product.images || []} />
        </div>

        {/* Product Info */}
        <div className="lg:col-span-2">
          <ProductInfo product={product} onAddToCart={addToCart} />
        </div>
      </div>

      {/* Specs & Reviews */}
      <div className="mt-16 lg:mt-24 space-y-16">
        <ProductSpecs product={product} />
        <ProductReviews reviews={reviews} product={product} />
      </div>
    </div>
  );
}
