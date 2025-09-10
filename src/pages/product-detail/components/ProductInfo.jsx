import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductInfo = ({ product }) => {
  const [isFavorited, setIsFavorited] = useState(product?.isFavorited || false);

  const handleFavoriteToggle = () => {
    setIsFavorited(!isFavorited);
    // API call to update favorite status
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location?.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard?.writeText(window.location?.href);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name={index < Math.floor(rating) ? "Star" : "Star"}
        size={16}
        className={index < Math.floor(rating) ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Product Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-semibold text-text-primary leading-tight">
              {product?.name}
            </h1>
            <p className="text-text-secondary mt-1">{product?.brand}</p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleShare}
              className="text-text-secondary hover:text-text-primary"
            >
              <Icon name="Share2" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleFavoriteToggle}
              className={isFavorited ? "text-error" : "text-text-secondary hover:text-text-primary"}
            >
              <Icon name={isFavorited ? "Heart" : "Heart"} size={20} className={isFavorited ? "fill-current" : ""} />
            </Button>
          </div>
        </div>

        {/* Price and AI Confidence */}
        <div className="flex items-center space-x-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-text-primary">
              ${product?.price?.toFixed(2)}
            </span>
            {product?.originalPrice && product?.originalPrice > product?.price && (
              <span className="text-lg text-text-secondary line-through">
                ${product?.originalPrice?.toFixed(2)}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-sm">
            <Icon name="Zap" size={14} />
            <span className="text-sm font-medium">AI Match: {product?.aiConfidence}%</span>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            {renderStars(product?.rating)}
            <span className="text-sm font-medium text-text-primary ml-1">
              {product?.rating?.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-text-secondary">
            ({product?.reviewCount} reviews)
          </span>
        </div>

        {/* Availability Status */}
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            product?.inStock ? 'bg-success' : 'bg-error'
          }`} />
          <span className={`text-sm font-medium ${
            product?.inStock ? 'text-success' : 'text-error'
          }`}>
            {product?.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
          {product?.inStock && product?.stockCount <= 10 && (
            <span className="text-sm text-warning">
              Only {product?.stockCount} left!
            </span>
          )}
        </div>
      </div>
      {/* AI Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {product?.hasVirtualTryOn && (
          <Button
            variant="outline"
            className="flex items-center justify-center space-x-2 h-12"
            iconName="Camera"
            iconPosition="left"
          >
            Virtual Try-On
          </Button>
        )}
        {product?.hasSizeRecommendation && (
          <Button
            variant="outline"
            className="flex items-center justify-center space-x-2 h-12"
            iconName="Ruler"
            iconPosition="left"
          >
            Size Guide
          </Button>
        )}
        {product?.hasStyleMatch && (
          <Button
            variant="outline"
            className="flex items-center justify-center space-x-2 h-12"
            iconName="Palette"
            iconPosition="left"
          >
            Style Match
          </Button>
        )}
      </div>
      {/* Product Description */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-text-primary">Description</h3>
        <p className="text-text-secondary leading-relaxed">
          {product?.description}
        </p>
      </div>
      {/* Key Features */}
      {product?.features && product?.features?.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-text-primary">Key Features</h3>
          <ul className="space-y-2">
            {product?.features?.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-text-secondary">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProductInfo;