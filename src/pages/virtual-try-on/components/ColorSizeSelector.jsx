import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ColorSizeSelector = ({ 
  colors = [], 
  sizes = [], 
  selectedColor, 
  selectedSize, 
  onColorChange, 
  onSizeChange,
  productType = 'lipstick',
  className = "" 
}) => {
  const [activeTab, setActiveTab] = useState(colors?.length > 0 ? 'colors' : 'sizes');

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-xl p-4 ${className}`}>
      {/* Tab Headers */}
      <div className="flex space-x-1 mb-4">
        {colors?.length > 0 && (
          <button
            onClick={() => setActiveTab('colors')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'colors' ?'bg-accent text-accent-foreground' :'text-gray-600 hover:text-gray-900'
            }`}
          >
            Colors
          </button>
        )}
        {sizes?.length > 0 && (
          <button
            onClick={() => setActiveTab('sizes')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'sizes' ?'bg-accent text-accent-foreground' :'text-gray-600 hover:text-gray-900'
            }`}
          >
            Sizes
          </button>
        )}
      </div>
      {/* Color Selection */}
      {activeTab === 'colors' && colors?.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900">Choose Color</h4>
          <div className="flex flex-wrap gap-2">
            {colors?.map((color) => (
              <button
                key={color?.id}
                onClick={() => onColorChange(color)}
                className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                  selectedColor?.id === color?.id
                    ? 'border-accent scale-110' :'border-gray-200 hover:border-gray-300'
                }`}
                style={{ backgroundColor: color?.hex }}
                aria-label={`Select ${color?.name} color`}
              >
                {selectedColor?.id === color?.id && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon 
                      name="Check" 
                      size={16} 
                      className={color?.hex === '#FFFFFF' || color?.hex === '#ffffff' ? 'text-gray-900' : 'text-white'} 
                    />
                  </div>
                )}
              </button>
            ))}
          </div>
          {selectedColor && (
            <p className="text-sm text-gray-600">
              Selected: <span className="font-medium">{selectedColor?.name}</span>
            </p>
          )}
        </div>
      )}
      {/* Size Selection */}
      {activeTab === 'sizes' && sizes?.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900">Choose Size</h4>
          <div className="grid grid-cols-4 gap-2">
            {sizes?.map((size) => (
              <button
                key={size?.id}
                onClick={() => onSizeChange(size)}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                  selectedSize?.id === size?.id
                    ? 'bg-accent text-accent-foreground border-accent'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
                disabled={!size?.available}
              >
                {size?.label}
                {!size?.available && (
                  <div className="absolute inset-0 bg-gray-100/80 rounded-lg flex items-center justify-center">
                    <Icon name="X" size={12} className="text-gray-400" />
                  </div>
                )}
              </button>
            ))}
          </div>
          {selectedSize && (
            <p className="text-sm text-gray-600">
              Selected: <span className="font-medium">{selectedSize?.label}</span>
              {selectedSize?.measurements && (
                <span className="block text-xs text-gray-500 mt-1">
                  {selectedSize?.measurements}
                </span>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ColorSizeSelector;