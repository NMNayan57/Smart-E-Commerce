import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedProducts = ({ products, title = "Related Products" }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={12}
        className={index < Math.floor(rating) ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
        <Link 
          to="/product-catalog"
          className="text-accent hover:text-accent/80 text-sm font-medium flex items-center space-x-1"
        >
          <span>View All</span>
          <Icon name="ArrowRight" size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((product) => (
          <div key={product?.id} className="group">
            <div className="bg-surface rounded-md overflow-hidden elevation-1 transition-all duration-200 group-hover:elevation-2">
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <Link to={`/product-detail?id=${product?.id}`}>
                  <Image
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                
                {/* AI Badge */}
                {product?.aiRecommended && (
                  <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-sm text-xs font-medium flex items-center space-x-1">
                    <Icon name="Zap" size={10} />
                    <span>AI Pick</span>
                  </div>
                )}

                {/* Discount Badge */}
                {product?.discount && (
                  <div className="absolute top-2 right-2 bg-error text-error-foreground px-2 py-1 rounded-sm text-xs font-medium">
                    -{product?.discount}%
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="w-8 h-8"
                    >
                      <Icon name="Eye" size={14} />
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="w-8 h-8"
                    >
                      <Icon name="Heart" size={14} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-3 space-y-2">
                <Link 
                  to={`/product-detail?id=${product?.id}`}
                  className="block"
                >
                  <h3 className="font-medium text-text-primary text-sm leading-tight line-clamp-2 group-hover:text-accent transition-colors duration-200">
                    {product?.name}
                  </h3>
                </Link>

                {/* Brand */}
                <p className="text-xs text-text-secondary">{product?.brand}</p>

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {renderStars(product?.rating)}
                  <span className="text-xs text-text-secondary ml-1">
                    ({product?.reviewCount})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-text-primary">
                    ${product?.price?.toFixed(2)}
                  </span>
                  {product?.originalPrice && product?.originalPrice > product?.price && (
                    <span className="text-xs text-text-secondary line-through">
                      ${product?.originalPrice?.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* AI Confidence */}
                {product?.aiConfidence && (
                  <div className="flex items-center space-x-1 text-xs text-accent">
                    <Icon name="Zap" size={10} />
                    <span>{product?.aiConfidence}% match</span>
                  </div>
                )}

                {/* Add to Cart */}
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  iconName="ShoppingCart"
                  iconPosition="left"
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* AI Explanation */}
      <div className="bg-accent/10 border border-accent/20 rounded-sm p-4">
        <div className="flex items-start space-x-2">
          <Icon name="Zap" size={16} className="text-accent mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-accent mb-1">Why these recommendations?</p>
            <p className="text-sm text-text-secondary">
              Our AI analyzed your browsing history, preferences, and similar customer purchases 
              to suggest these products that match your style and interests.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;