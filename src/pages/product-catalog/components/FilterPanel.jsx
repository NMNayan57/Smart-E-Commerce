import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  isMobile = false 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    brands: false,
    sizes: false,
    colors: false,
    aiFilters: true
  });

  const categories = [
    { id: 'electronics', name: 'Electronics', count: 245 },
    { id: 'clothing', name: 'Clothing', count: 189 },
    { id: 'home', name: 'Home & Garden', count: 156 },
    { id: 'beauty', name: 'Beauty & Personal Care', count: 134 },
    { id: 'sports', name: 'Sports & Outdoors', count: 98 },
    { id: 'books', name: 'Books', count: 76 }
  ];

  const brands = [
    { id: 'apple', name: 'Apple', count: 45 },
    { id: 'samsung', name: 'Samsung', count: 38 },
    { id: 'nike', name: 'Nike', count: 52 },
    { id: 'adidas', name: 'Adidas', count: 41 },
    { id: 'sony', name: 'Sony', count: 29 },
    { id: 'lg', name: 'LG', count: 23 }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  
  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Red', hex: '#E53E3E' },
    { name: 'Blue', hex: '#3182CE' },
    { name: 'Green', hex: '#38A169' },
    { name: 'Yellow', hex: '#D69E2E' },
    { name: 'Purple', hex: '#805AD5' },
    { name: 'Pink', hex: '#D53F8C' }
  ];

  const aiFilters = [
    { id: 'similar-viewed', name: 'Similar to Recently Viewed', active: true },
    { id: 'trending-style', name: 'Trending in Your Style', active: false },
    { id: 'recommended', name: 'AI Recommended', active: true },
    { id: 'price-drop', name: 'Price Drop Alert', active: false },
    { id: 'back-in-stock', name: 'Back in Stock', active: false }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (type, value, checked) => {
    const newFilters = { ...localFilters };
    
    if (type === 'categories' || type === 'brands' || type === 'sizes' || type === 'colors') {
      if (!newFilters?.[type]) newFilters[type] = [];
      
      if (checked) {
        newFilters[type] = [...newFilters?.[type], value];
      } else {
        newFilters[type] = newFilters?.[type]?.filter(item => item !== value);
      }
    } else if (type === 'price') {
      newFilters.price = { ...newFilters?.price, [value]: checked };
    } else if (type === 'aiFilters') {
      if (!newFilters?.aiFilters) newFilters.aiFilters = [];
      
      if (checked) {
        newFilters.aiFilters = [...newFilters?.aiFilters, value];
      } else {
        newFilters.aiFilters = newFilters?.aiFilters?.filter(item => item !== value);
      }
    }
    
    setLocalFilters(newFilters);
  };

  const handlePriceRangeChange = (field, value) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev?.priceRange,
        [field]: value
      }
    }));
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
    if (isMobile) onClose();
  };

  const clearFilters = () => {
    const clearedFilters = {
      categories: [],
      brands: [],
      sizes: [],
      colors: [],
      priceRange: { min: '', max: '' },
      aiFilters: []
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const FilterSection = ({ title, sectionKey, children }) => (
    <div className="border-b border-border pb-4 mb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="font-medium text-text-primary">{title}</h3>
        <Icon 
          name={expandedSections?.[sectionKey] ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          color="var(--color-text-secondary)"
        />
      </button>
      
      {expandedSections?.[sectionKey] && (
        <div className="mt-3 space-y-2">
          {children}
        </div>
      )}
    </div>
  );

  const panelContent = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-text-primary">Filters</h2>
        {isMobile && (
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-text-primary"
          >
            <Icon name="X" size={20} />
          </button>
        )}
      </div>

      {/* Filter Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* AI Smart Filters */}
        <FilterSection title="AI Smart Filters" sectionKey="aiFilters">
          {aiFilters?.map((filter) => (
            <div key={filter?.id} className="flex items-center space-x-2">
              <Checkbox
                checked={localFilters?.aiFilters?.includes(filter?.id) || false}
                onChange={(e) => handleFilterChange('aiFilters', filter?.id, e?.target?.checked)}
              />
              <span className="text-sm text-text-primary flex-1">{filter?.name}</span>
              {filter?.active && (
                <div className="w-2 h-2 bg-accent rounded-full" />
              )}
            </div>
          ))}
        </FilterSection>

        {/* Categories */}
        <FilterSection title="Categories" sectionKey="categories">
          {categories?.map((category) => (
            <div key={category?.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={localFilters?.categories?.includes(category?.id) || false}
                  onChange={(e) => handleFilterChange('categories', category?.id, e?.target?.checked)}
                />
                <span className="text-sm text-text-primary">{category?.name}</span>
              </div>
              <span className="text-xs text-text-secondary">({category?.count})</span>
            </div>
          ))}
        </FilterSection>

        {/* Price Range */}
        <FilterSection title="Price Range" sectionKey="price">
          <div className="space-y-3">
            <div className="flex space-x-2">
              <Input
                type="number"
                placeholder="Min"
                value={localFilters?.priceRange?.min || ''}
                onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                className="flex-1"
              />
              <Input
                type="number"
                placeholder="Max"
                value={localFilters?.priceRange?.max || ''}
                onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                className="flex-1"
              />
            </div>
            
            <div className="space-y-2">
              {[
                { label: 'Under $25', value: 'under-25' },
                { label: '$25 - $50', value: '25-50' },
                { label: '$50 - $100', value: '50-100' },
                { label: '$100 - $200', value: '100-200' },
                { label: 'Over $200', value: 'over-200' }
              ]?.map((range) => (
                <div key={range?.value} className="flex items-center space-x-2">
                  <Checkbox
                    checked={localFilters?.price?.[range?.value] || false}
                    onChange={(e) => handleFilterChange('price', range?.value, e?.target?.checked)}
                  />
                  <span className="text-sm text-text-primary">{range?.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FilterSection>

        {/* Brands */}
        <FilterSection title="Brands" sectionKey="brands">
          {brands?.map((brand) => (
            <div key={brand?.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={localFilters?.brands?.includes(brand?.id) || false}
                  onChange={(e) => handleFilterChange('brands', brand?.id, e?.target?.checked)}
                />
                <span className="text-sm text-text-primary">{brand?.name}</span>
              </div>
              <span className="text-xs text-text-secondary">({brand?.count})</span>
            </div>
          ))}
        </FilterSection>

        {/* Sizes */}
        <FilterSection title="Sizes" sectionKey="sizes">
          <div className="flex flex-wrap gap-2">
            {sizes?.map((size) => (
              <button
                key={size}
                onClick={() => {
                  const isSelected = localFilters?.sizes?.includes(size);
                  handleFilterChange('sizes', size, !isSelected);
                }}
                className={`px-3 py-1 text-sm border rounded-sm transition-colors ${
                  localFilters?.sizes?.includes(size)
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border text-text-secondary hover:border-accent'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Colors */}
        <FilterSection title="Colors" sectionKey="colors">
          <div className="flex flex-wrap gap-2">
            {colors?.map((color) => (
              <button
                key={color?.name}
                onClick={() => {
                  const isSelected = localFilters?.colors?.includes(color?.name);
                  handleFilterChange('colors', color?.name, !isSelected);
                }}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  localFilters?.colors?.includes(color?.name)
                    ? 'border-accent scale-110' :'border-border hover:border-accent'
                }`}
                style={{ backgroundColor: color?.hex }}
                title={color?.name}
              />
            ))}
          </div>
        </FilterSection>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="default"
          fullWidth
          onClick={applyFilters}
        >
          Apply Filters
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={clearFilters}
        >
          Clear All
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {isOpen && (
          <div className="fixed inset-0 z-50 bg-background">
            {panelContent}
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`bg-card border-r border-border transition-all duration-300 ${
      isOpen ? 'w-80' : 'w-0 overflow-hidden'
    }`}>
      {panelContent}
    </div>
  );
};

export default FilterPanel;