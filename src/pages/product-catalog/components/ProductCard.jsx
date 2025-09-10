import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onAddToCart, onToggleWishlist }) => {
  const [isWishlisted, setIsWishlisted] = useState(product?.isWishlisted || false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const handleWishlistToggle = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsWishlisted(!isWishlisted);
    onToggleWishlist(product?.id, !isWishlisted);
  };

  const handleQuickAdd = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (product?.hasVariants) {
      setShowQuickAdd(true);
    } else {
      onAddToCart(product);
    }
  };

  const handleAddToCart = () => {
    const productWithVariants = {
      ...product,
      selectedSize,
      selectedColor
    };
    onAddToCart(productWithVariants);
    setShowQuickAdd(false);
    setSelectedSize('');
    setSelectedColor('');
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <>
      <div className="bg-card rounded-md overflow-hidden elevation-1 hover:elevation-2 transition-all duration-200 ease-smart group">
        <Link to={`/product-detail/${product?.id}`} className="block">
          <div className="relative overflow-hidden">
            <Image
              src={product?.image}
              alt={product?.name}
              className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Wishlist Button */}
            <button
              onClick={handleWishlistToggle}
              className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white hover:scale-110"
            >
              <Icon 
                name={isWishlisted ? "Heart" : "Heart"} 
                size={16} 
                color={isWishlisted ? "#E53E3E" : "#718096"}
                className={isWishlisted ? "fill-current" : ""}
              />
            </button>

            {/* AI Confidence Badge */}
            {product?.aiConfidence && (
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-sm text-xs font-medium">
                <span className={getConfidenceColor(product?.aiConfidence)}>
                  AI {product?.aiConfidence}%
                </span>
              </div>
            )}

            {/* Sale Badge */}
            {product?.isOnSale && (
              <div className="absolute bottom-3 left-3 bg-error text-error-foreground px-2 py-1 rounded-sm text-xs font-medium">
                SALE
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="font-medium text-text-primary mb-1 line-clamp-2 group-hover:text-accent transition-colors">
              {product?.name}
            </h3>
            
            <p className="text-sm text-text-secondary mb-2 line-clamp-1">
              {product?.brand}
            </p>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-text-primary">
                  ${product?.price}
                </span>
                {product?.originalPrice && (
                  <span className="text-sm text-text-secondary line-through">
                    ${product?.originalPrice}
                  </span>
                )}
              </div>
              
              {product?.rating && (
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} color="#D69E2E" className="fill-current" />
                  <span className="text-sm text-text-secondary">
                    {product?.rating}
                  </span>
                </div>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${
                product?.stock > 10 ? 'text-success' : 
                product?.stock > 0 ? 'text-warning' : 'text-error'
              }`}>
                {product?.stock > 10 ? 'In Stock' : 
                 product?.stock > 0 ? `Only ${product?.stock} left` : 'Out of Stock'}
              </span>
            </div>
          </div>
        </Link>

        {/* Quick Add Button */}
        <div className="px-4 pb-4">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={handleQuickAdd}
            disabled={product?.stock === 0}
            iconName="Plus"
            iconPosition="left"
            iconSize={14}
          >
            Quick Add
          </Button>
        </div>
      </div>
      {/* Quick Add Modal */}
      {showQuickAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop">
          <div className="bg-card rounded-md p-6 m-4 max-w-sm w-full elevation-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Select Options</h3>
              <button
                onClick={() => setShowQuickAdd(false)}
                className="w-6 h-6 flex items-center justify-center text-text-secondary hover:text-text-primary"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            <div className="space-y-4">
              {product?.sizes && (
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product?.sizes?.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1 text-sm border rounded-sm transition-colors ${
                          selectedSize === size
                            ? 'border-accent bg-accent text-accent-foreground'
                            : 'border-border text-text-secondary hover:border-accent'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product?.colors && (
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product?.colors?.map((color) => (
                      <button
                        key={color?.name}
                        onClick={() => setSelectedColor(color?.name)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColor === color?.name
                            ? 'border-accent scale-110' :'border-border hover:border-accent'
                        }`}
                        style={{ backgroundColor: color?.hex }}
                        title={color?.name}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3 mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowQuickAdd(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleAddToCart}
                disabled={
                  (product?.sizes && !selectedSize) || 
                  (product?.colors && !selectedColor)
                }
                className="flex-1"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;