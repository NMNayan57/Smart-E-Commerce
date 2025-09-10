import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductSelector = ({ 
  products, 
  selectedProduct, 
  onProductChange, 
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleProductSelect = (product) => {
    onProductChange(product);
    setIsExpanded(false);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Selected Product Display */}
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white/95 px-4 py-3 rounded-xl flex items-center space-x-3 w-full justify-between"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden">
            <img 
              src={selectedProduct?.image} 
              alt={selectedProduct?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left">
            <p className="font-medium text-sm">{selectedProduct?.name}</p>
            <p className="text-xs text-gray-600">{selectedProduct?.brand}</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-gray-600"
        />
      </Button>
      {/* Product List Dropdown */}
      {isExpanded && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 max-h-64 overflow-y-auto z-10">
          {products?.map((product) => (
            <button
              key={product?.id}
              onClick={() => handleProductSelect(product)}
              className={`w-full px-4 py-3 flex items-center space-x-3 hover:bg-gray-50/80 transition-colors ${
                selectedProduct?.id === product?.id ? 'bg-accent/10' : ''
              }`}
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden">
                <img 
                  src={product?.image} 
                  alt={product?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left flex-1">
                <p className="font-medium text-sm text-gray-900">{product?.name}</p>
                <p className="text-xs text-gray-600">{product?.brand}</p>
                <p className="text-xs font-medium text-accent">${product?.price}</p>
              </div>
              {selectedProduct?.id === product?.id && (
                <Icon name="Check" size={16} className="text-accent" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSelector;