import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ 
  products, 
  loading, 
  onAddToCart, 
  onToggleWishlist,
  hasMore,
  onLoadMore 
}) => {
  const SkeletonCard = () => (
    <div className="bg-card rounded-md overflow-hidden elevation-1">
      <div className="skeleton h-48 sm:h-56" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="flex justify-between items-center">
          <div className="skeleton h-4 w-16" />
          <div className="skeleton h-3 w-12" />
        </div>
        <div className="skeleton h-8 w-full" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
        {products?.map((product) => (
          <ProductCard
            key={product?.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
        
        {/* Loading Skeleton Cards */}
        {loading && (
          <>
            {Array.from({ length: 8 })?.map((_, index) => (
              <SkeletonCard key={`skeleton-${index}`} />
            ))}
          </>
        )}
      </div>
      {/* Load More Button */}
      {hasMore && !loading && (
        <div className="flex justify-center pt-8">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-accent text-accent-foreground rounded-sm font-medium hover:bg-accent/90 transition-colors"
          >
            Load More Products
          </button>
        </div>
      )}
      {/* No Products Message */}
      {!loading && products?.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-text-secondary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No products found
          </h3>
          <p className="text-text-secondary max-w-md mx-auto">
            We couldn't find any products matching your current filters. 
            Try adjusting your search criteria or browse our categories.
          </p>
        </div>
      )}
      {/* End of Results */}
      {!hasMore && products?.length > 0 && !loading && (
        <div className="text-center py-8">
          <p className="text-text-secondary">
            You've seen all {products?.length} products
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;