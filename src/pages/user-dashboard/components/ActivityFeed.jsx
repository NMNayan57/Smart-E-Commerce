import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'viewed':
        return 'Eye';
      case 'saved':
        return 'Heart';
      case 'ai_learning':
        return 'Brain';
      case 'purchased':
        return 'ShoppingBag';
      case 'reviewed':
        return 'Star';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'viewed':
        return 'text-accent bg-accent/10';
      case 'saved':
        return 'text-destructive bg-destructive/10';
      case 'ai_learning':
        return 'text-success bg-success/10';
      case 'purchased':
        return 'text-warning bg-warning/10';
      case 'reviewed':
        return 'text-accent bg-accent/10';
      default:
        return 'text-text-secondary bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Recent Activity</h3>
        <Link to="/activity-history" className="text-sm text-accent hover:text-accent/80 transition-colors">
          View All
        </Link>
      </div>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3">
            <div className={`p-2 rounded-full ${getActivityColor(activity?.type)} flex-shrink-0`}>
              <Icon name={getActivityIcon(activity?.type)} size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-text-primary">
                    {activity?.description}
                  </p>
                  {activity?.productName && (
                    <Link 
                      to={activity?.productLink || '#'} 
                      className="text-sm text-accent hover:text-accent/80 transition-colors font-medium"
                    >
                      {activity?.productName}
                    </Link>
                  )}
                  {activity?.aiInsight && (
                    <p className="text-xs text-text-secondary mt-1 bg-muted p-2 rounded-sm">
                      <Icon name="Lightbulb" size={12} className="inline mr-1" />
                      {activity?.aiInsight}
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0 ml-3">
                  {activity?.productImage && (
                    <Image
                      src={activity?.productImage}
                      alt={activity?.productName}
                      className="w-8 h-8 object-cover rounded-sm"
                    />
                  )}
                  <span className="text-xs text-text-secondary">
                    {formatTimeAgo(activity?.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;