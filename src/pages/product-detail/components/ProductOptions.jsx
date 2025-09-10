import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductOptions = ({ product, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product?.stockCount) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    const options = {
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    };
    onAddToCart(product, options);
  };

  const canAddToCart = product?.inStock && 
    (!product?.sizes || selectedSize) && 
    (!product?.colors || selectedColor);

  return (
    <div className="space-y-6">
      {/* Size Selection */}
      {product?.sizes && product?.sizes?.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-text-primary">Size</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSizeGuide(!showSizeGuide)}
              className="text-accent hover:text-accent"
            >
              <Icon name="Ruler" size={16} className="mr-1" />
              Size Guide
            </Button>
          </div>
          
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {product?.sizes?.map((size) => (
              <button
                key={size?.value}
                onClick={() => setSelectedSize(size?.value)}
                disabled={!size?.available}
                className={`h-12 border rounded-sm text-sm font-medium transition-all duration-200 ${
                  selectedSize === size?.value
                    ? 'border-accent bg-accent text-accent-foreground'
                    : size?.available
                    ? 'border-border hover:border-accent text-text-primary' :'border-border bg-muted text-text-secondary cursor-not-allowed'
                }`}
              >
                {size?.label}
                {size?.aiRecommended && (
                  <div className="w-1 h-1 bg-accent rounded-full mx-auto mt-1" />
                )}
              </button>
            ))}
          </div>

          {/* AI Size Recommendation */}
          {product?.aiSizeRecommendation && (
            <div className="bg-accent/10 border border-accent/20 rounded-sm p-3">
              <div className="flex items-start space-x-2">
                <Icon name="Zap" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-accent">AI Recommendation</p>
                  <p className="text-sm text-text-secondary mt-1">
                    Based on your profile, we recommend size <strong>{product?.aiSizeRecommendation}</strong>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Color Selection */}
      {product?.colors && product?.colors?.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-text-primary">Color</h3>
          <div className="flex flex-wrap gap-3">
            {product?.colors?.map((color) => (
              <button
                key={color?.value}
                onClick={() => setSelectedColor(color?.value)}
                className={`flex items-center space-x-2 px-3 py-2 border rounded-sm transition-all duration-200 ${
                  selectedColor === color?.value
                    ? 'border-accent bg-accent/10' :'border-border hover:border-accent/50'
                }`}
              >
                <div
                  className="w-4 h-4 rounded-full border border-border"
                  style={{ backgroundColor: color?.hex }}
                />
                <span className="text-sm font-medium text-text-primary">
                  {color?.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Quantity Selection */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-text-primary">Quantity</h3>
        <div className="flex items-center space-x-3">
          <div className="flex items-center border border-border rounded-sm">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="h-10 w-10 rounded-none"
            >
              <Icon name="Minus" size={16} />
            </Button>
            <span className="px-4 py-2 text-center min-w-[60px] font-medium">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= product?.stockCount}
              className="h-10 w-10 rounded-none"
            >
              <Icon name="Plus" size={16} />
            </Button>
          </div>
          <span className="text-sm text-text-secondary">
            {product?.stockCount} available
          </span>
        </div>
      </div>
      {/* Add to Cart Button */}
      <div className="space-y-3">
        <Button
          variant="default"
          size="lg"
          fullWidth
          onClick={handleAddToCart}
          disabled={!canAddToCart}
          iconName="ShoppingCart"
          iconPosition="left"
        >
          {!product?.inStock 
            ? 'Out of Stock' 
            : `Add to Cart - $${(product?.price * quantity)?.toFixed(2)}`
          }
        </Button>

        {/* Buy Now Button */}
        <Button
          variant="outline"
          size="lg"
          fullWidth
          disabled={!canAddToCart}
          iconName="Zap"
          iconPosition="left"
        >
          Buy Now
        </Button>
      </div>
      {/* Additional Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="ghost"
          className="flex items-center justify-center space-x-2"
          iconName="Heart"
          iconPosition="left"
        >
          Add to Wishlist
        </Button>
        <Button
          variant="ghost"
          className="flex items-center justify-center space-x-2"
          iconName="BarChart3"
          iconPosition="left"
        >
          Compare
        </Button>
      </div>
      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-md max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Size Guide</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSizeGuide(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2">Size</th>
                        <th className="text-left py-2">Chest</th>
                        <th className="text-left py-2">Waist</th>
                        <th className="text-left py-2">Length</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border">
                        <td className="py-2">S</td>
                        <td className="py-2">36"</td>
                        <td className="py-2">30"</td>
                        <td className="py-2">28"</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-2">M</td>
                        <td className="py-2">38"</td>
                        <td className="py-2">32"</td>
                        <td className="py-2">29"</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-2">L</td>
                        <td className="py-2">40"</td>
                        <td className="py-2">34"</td>
                        <td className="py-2">30"</td>
                      </tr>
                      <tr>
                        <td className="py-2">XL</td>
                        <td className="py-2">42"</td>
                        <td className="py-2">36"</td>
                        <td className="py-2">31"</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-text-secondary">
                  Measurements are in inches. For best fit, measure yourself and compare with the size chart.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductOptions;