import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActionTile = ({ title, description, icon, count, link, color = 'accent' }) => {
  const getColorClasses = (colorName) => {
    switch (colorName) {
      case 'success':
        return 'bg-success/10 text-success border-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'destructive':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-accent/10 text-accent border-accent/20';
    }
  };

  return (
    <Link to={link} className="block group">
      <div className="bg-card border border-border rounded-md p-4 hover:elevation-2 transition-all duration-200 group-hover:border-accent/30">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2 rounded-sm ${getColorClasses(color)}`}>
            <Icon name={icon} size={20} />
          </div>
          {count !== undefined && (
            <span className="text-2xl font-bold text-text-primary">
              {count}
            </span>
          )}
        </div>
        <div>
          <h3 className="font-medium text-text-primary mb-1 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default QuickActionTile;