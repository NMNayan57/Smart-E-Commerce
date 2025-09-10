import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  const getFilterChips = () => {
    const chips = [];

    // Category chips
    if (activeFilters?.categories?.length > 0) {
      activeFilters?.categories?.forEach(category => {
        chips?.push({
          id: `category-${category}`,
          label: category?.charAt(0)?.toUpperCase() + category?.slice(1),
          type: 'categories',
          value: category
        });
      });
    }

    // Brand chips
    if (activeFilters?.brands?.length > 0) {
      activeFilters?.brands?.forEach(brand => {
        chips?.push({
          id: `brand-${brand}`,
          label: brand?.charAt(0)?.toUpperCase() + brand?.slice(1),
          type: 'brands',
          value: brand
        });
      });
    }

    // Price range chip
    if (activeFilters?.priceRange?.min || activeFilters?.priceRange?.max) {
      const min = activeFilters?.priceRange?.min || '0';
      const max = activeFilters?.priceRange?.max || '∞';
      chips?.push({
        id: 'price-range',
        label: `$${min} - $${max}`,
        type: 'priceRange',
        value: 'range'
      });
    }

    // Size chips
    if (activeFilters?.sizes?.length > 0) {
      activeFilters?.sizes?.forEach(size => {
        chips?.push({
          id: `size-${size}`,
          label: `Size ${size}`,
          type: 'sizes',
          value: size
        });
      });
    }

    // Color chips
    if (activeFilters?.colors?.length > 0) {
      activeFilters?.colors?.forEach(color => {
        chips?.push({
          id: `color-${color}`,
          label: color,
          type: 'colors',
          value: color
        });
      });
    }

    // AI Filter chips
    if (activeFilters?.aiFilters?.length > 0) {
      const aiFilterLabels = {
        'similar-viewed': 'Similar to Viewed',
        'trending-style': 'Trending Style',
        'recommended': 'AI Recommended',
        'price-drop': 'Price Drop',
        'back-in-stock': 'Back in Stock'
      };

      activeFilters?.aiFilters?.forEach(filter => {
        chips?.push({
          id: `ai-${filter}`,
          label: aiFilterLabels?.[filter] || filter,
          type: 'aiFilters',
          value: filter,
          isAI: true
        });
      });
    }

    return chips;
  };

  const chips = getFilterChips();

  if (chips?.length === 0) {
    return null;
  }

  return (
    <div className="bg-background border-b border-border px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-text-primary">
          Active Filters ({chips?.length})
        </span>
        {chips?.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-sm text-accent hover:text-accent/80 font-medium transition-colors"
          >
            Clear All
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
        {chips?.map((chip) => (
          <div
            key={chip?.id}
            className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              chip?.isAI
                ? 'bg-accent/10 text-accent border border-accent/20' :'bg-muted text-text-primary border border-border'
            }`}
          >
            {chip?.isAI && (
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
            )}
            <span>{chip?.label}</span>
            <button
              onClick={() => onRemoveFilter(chip?.type, chip?.value)}
              className="w-4 h-4 flex items-center justify-center hover:bg-black/10 rounded-full transition-colors"
            >
              <Icon name="X" size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterChips;