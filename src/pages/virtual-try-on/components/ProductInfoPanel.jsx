import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductInfoPanel = ({ 
  product, 
  selectedColor, 
  selectedSize, 
  onAddToCart, 
  onClose,
  isVisible = false,
  className = "" 
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      await onAddToCart({
        product,
        color: selectedColor,
        size: selectedSize,
        quantity
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl transform transition-transform duration-300 ease-out z-50 ${
      isVisible ? 'translate-y-0' : 'translate-y-full'
    } ${className}`}>
      {/* Handle */}
      <div className="flex justify-center pt-3 pb-2">
        <div className="w-12 h-1 bg-gray-300 rounded-full" />
      </div>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Product Details</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          <Icon name="X" size={20} />
        </Button>
      </div>
      {/* Content */}
      <div className="px-6 py-4 max-h-96 overflow-y-auto">
        {/* Product Info */}
        <div className="flex space-x-4 mb-6">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
            <img 
              src={product?.image} 
              alt={product?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">{product?.name}</h4>
            <p className="text-sm text-gray-600 mb-2">{product?.brand}</p>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-accent">${product?.price}</span>
              {product?.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ${product?.originalPrice}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Selected Options */}
        <div className="space-y-3 mb-6">
          {selectedColor && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Color:</span>
              <div className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded-full border border-gray-200"
                  style={{ backgroundColor: selectedColor?.hex }}
                />
                <span className="text-sm font-medium">{selectedColor?.name}</span>
              </div>
            </div>
          )}
          {selectedSize && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Size:</span>
              <span className="text-sm font-medium">{selectedSize?.label}</span>
            </div>
          )}
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-gray-600">Quantity:</span>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="w-8 h-8"
            >
              <Icon name="Minus" size={14} />
            </Button>
            <span className="text-lg font-medium w-8 text-center">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= 10}
              className="w-8 h-8"
            >
              <Icon name="Plus" size={14} />
            </Button>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-4 mb-6">
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Description</h5>
            <p className="text-sm text-gray-600 leading-relaxed">
              {product?.description}
            </p>
          </div>

          {product?.features && (
            <div>
              <h5 className="font-medium text-gray-900 mb-2">Features</h5>
              <ul className="space-y-1">
                {product?.features?.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                    <Icon name="Check" size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Availability */}
          <div className="flex items-center space-x-2">
            <Icon 
              name={product?.inStock ? "CheckCircle" : "XCircle"} 
              size={16} 
              className={product?.inStock ? "text-green-500" : "text-red-500"}
            />
            <span className={`text-sm font-medium ${
              product?.inStock ? "text-green-600" : "text-red-600"
            }`}>
              {product?.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        </div>
      </div>
      {/* Actions */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
        <div className="flex space-x-3">
          <Button
            variant="outline"
            className="flex-1"
            iconName="Heart"
            iconPosition="left"
          >
            Save
          </Button>
          <Button
            variant="default"
            className="flex-1"
            onClick={handleAddToCart}
            loading={isAddingToCart}
            disabled={!product?.inStock}
            iconName="ShoppingCart"
            iconPosition="left"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoPanel;