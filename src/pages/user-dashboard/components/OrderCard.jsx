import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OrderCard = ({ order }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'text-success bg-success/10';
      case 'shipped':
        return 'text-accent bg-accent/10';
      case 'processing':
        return 'text-warning bg-warning/10';
      case 'cancelled':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-text-secondary bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'CheckCircle';
      case 'shipped':
        return 'Truck';
      case 'processing':
        return 'Clock';
      case 'cancelled':
        return 'XCircle';
      default:
        return 'Package';
    }
  };

  return (
    <div className="bg-card border border-border rounded-md p-4 hover:elevation-2 transition-all duration-200">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <Image
            src={order?.productImage}
            alt={order?.productName}
            className="w-16 h-16 object-cover rounded-sm"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-medium text-text-primary truncate">
                {order?.productName}
              </h3>
              <p className="text-sm text-text-secondary">
                Order #{order?.orderNumber}
              </p>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(order?.status)}`}>
              <Icon name={getStatusIcon(order?.status)} size={12} />
              <span>{order?.status}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              <span>${order?.price}</span>
              <span className="mx-2">•</span>
              <span>{order?.orderDate}</span>
            </div>
            <div className="flex space-x-2">
              <Link to={`/order-tracking/${order?.orderNumber}`}>
                <Button variant="outline" size="sm">
                  Track
                </Button>
              </Link>
              <Button variant="ghost" size="sm" iconName="RotateCcw">
                Reorder
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;