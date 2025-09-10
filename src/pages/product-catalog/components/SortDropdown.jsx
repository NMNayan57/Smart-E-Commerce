import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: 'relevance', label: 'Relevance', icon: 'Target' },
    { value: 'ai-recommended', label: 'AI Recommended', icon: 'Sparkles', isAI: true },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'rating', label: 'Customer Rating', icon: 'Star' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  const currentSortOption = sortOptions?.find(option => option?.value === currentSort);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-sm text-sm font-medium text-text-primary hover:bg-muted transition-colors"
      >
        <Icon name="ArrowUpDown" size={16} />
        <span>Sort: {currentSortOption?.label || 'Relevance'}</span>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="transition-transform duration-200"
        />
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-1 w-56 bg-card border border-border rounded-sm elevation-3 z-10">
          <div className="py-1">
            {sortOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleSortSelect(option?.value)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-sm text-left transition-colors ${
                  currentSort === option?.value
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-primary hover:bg-muted'
                }`}
              >
                <Icon 
                  name={option?.icon} 
                  size={16} 
                  color={option?.isAI ? 'var(--color-accent)' : 'currentColor'}
                />
                <span className="flex-1">{option?.label}</span>
                {option?.isAI && (
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                )}
                {currentSort === option?.value && (
                  <Icon name="Check" size={16} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;