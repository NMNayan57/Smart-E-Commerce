import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ onActionClick }) => {
  const quickActions = [
    {
      label: 'Search by image',
      icon: 'Camera',
      description: 'Upload photo to find similar products',
      action: 'image-search'
    },
    {
      label: 'Find similar items',
      icon: 'Search',
      description: 'Discover products like your favorites'
    },
    {
      label: 'Check order status',
      icon: 'Package',
      description: 'Track your recent purchases'
    },
    {
      label: 'Size guide',
      icon: 'Ruler',
      description: 'Get help with sizing'
    },
    {
      label: 'Return policy',
      icon: 'RotateCcw',
      description: 'Learn about returns'
    }
  ];

  return (
    <div className="border-t border-border bg-card p-4">
      <h3 className="text-sm font-medium text-text-primary mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        {quickActions?.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onActionClick?.(action?.action || action?.label)}
            className="justify-start h-auto p-3 flex-col items-start text-left"
          >
            <div className="flex items-center space-x-2 mb-1">
              <Icon name={action?.icon} size={14} />
              <span className="text-xs font-medium">{action?.label}</span>
            </div>
            <span className="text-xs text-muted-foreground leading-tight">
              {action?.description}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;