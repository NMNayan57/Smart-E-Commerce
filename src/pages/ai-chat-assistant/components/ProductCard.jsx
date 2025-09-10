import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ProductCard = ({ product }) => {
  const handleQuickAdd = (e) => {
    e?.preventDefault();
    // In a real app, this would add the product to cart
    console.log('Adding product to cart:', product?.id);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={`star-${i}`} name="Star" size={12} className="text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="star-half" name="StarHalf" size={12} className="text-yellow-400 fill-current" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating || 0);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`star-empty-${i}`} name="Star" size={12} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Link
      to={`/product-detail?id=${product?.id}`}
      className="block bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex space-x-4">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <img
            src={product?.image}
            alt={product?.name}
            className="w-20 h-20 object-cover rounded-md border border-border"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-text-primary mb-1 line-clamp-2">
            {product?.name}
          </h4>

          {/* Rating */}
          {product?.rating && (
            <div className="flex items-center space-x-1 mb-2">
              <div className="flex items-center">
                {renderStars(product?.rating)}
              </div>
              <span className="text-xs text-muted-foreground">
                ({product?.rating})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-text-primary">
              ${product?.price?.toFixed(2)}
            </span>

            {/* Quick Add Button */}
            <Button
              size="sm"
              onClick={handleQuickAdd}
              className="flex-shrink-0"
            >
              <Icon name="Plus" size={14} />
              <span className="ml-1 hidden sm:inline">Add</span>
            </Button>
          </div>

          {/* AI Confidence & Reason */}
          {(product?.confidence || product?.reason) && (
            <div className="mt-2 text-xs text-muted-foreground">
              {product?.confidence && (
                <div className="flex items-center space-x-1 mb-1">
                  <Icon 
                    name="Zap" 
                    size={10} 
                    className={`${
                      product?.confidence >= 90 
                        ? 'text-green-500' 
                        : product?.confidence >= 70 
                          ? 'text-yellow-500' :'text-red-500'
                    }`}
                  />
                  <span>{product?.confidence}% match</span>
                </div>
              )}
              {product?.reason && (
                <div className="text-xs leading-tight">
                  {product?.reason}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;