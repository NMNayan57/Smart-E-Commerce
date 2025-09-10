import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryTabs = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all', name: 'All', icon: 'Grid3X3', count: 1247 },
    { id: 'electronics', name: 'Electronics', icon: 'Smartphone', count: 245 },
    { id: 'clothing', name: 'Clothing', icon: 'Shirt', count: 189 },
    { id: 'home', name: 'Home', icon: 'Home', count: 156 },
    { id: 'beauty', name: 'Beauty', icon: 'Sparkles', count: 134 },
    { id: 'sports', name: 'Sports', icon: 'Dumbbell', count: 98 },
    { id: 'books', name: 'Books', icon: 'Book', count: 76 },
    { id: 'toys', name: 'Toys', icon: 'Gamepad2', count: 54 }
  ];

  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 overflow-x-auto py-3 scrollbar-hide">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-sm text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeCategory === category?.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeCategory === category?.id
                  ? 'bg-accent-foreground/20'
                  : 'bg-muted text-text-secondary'
              }`}>
                {category?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;