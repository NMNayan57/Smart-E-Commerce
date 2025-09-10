import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ items, shipping, tax, discount, deliveryOption }) => {
  // Mock cart items
  const mockItems = [
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      price: 129.99,
      quantity: 1,
      color: 'Black',
      size: 'One Size'
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
      price: 299.99,
      quantity: 1,
      color: 'Silver',
      size: '42mm'
    },
    {
      id: 3,
      name: 'Premium Coffee Beans',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop',
      price: 24.99,
      quantity: 2,
      color: 'Dark Roast',
      size: '1lb'
    }
  ];

  const subtotal = mockItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const shippingCost = deliveryOption?.price || 0;
  const taxAmount = subtotal * 0.08; // 8% tax
  const discountAmount = discount || 0;
  const total = subtotal + shippingCost + taxAmount - discountAmount;

  return (
    <div className="bg-surface border border-border rounded-sm p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Order Summary</h3>
      {/* Items */}
      <div className="space-y-4 mb-6">
        {mockItems?.map((item) => (
          <div key={item?.id} className="flex items-start space-x-3">
            <div className="relative">
              <Image
                src={item?.image}
                alt={item?.name}
                className="w-16 h-16 object-cover rounded-sm"
              />
              {item?.quantity > 1 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                  {item?.quantity}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-text-primary truncate">
                {item?.name}
              </h4>
              <div className="text-xs text-text-secondary mt-1">
                {item?.color} • {item?.size}
              </div>
              <div className="text-sm font-medium text-text-primary mt-1">
                ${(item?.price * item?.quantity)?.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Delivery Option */}
      {deliveryOption && (
        <div className="border-t border-border pt-4 mb-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Icon name={deliveryOption?.icon} size={16} className="text-accent" />
              <span className="text-text-primary">{deliveryOption?.name}</span>
            </div>
            <span className="font-medium text-text-primary">
              {deliveryOption?.price === 0 ? 'Free' : `$${deliveryOption?.price?.toFixed(2)}`}
            </span>
          </div>
          <div className="text-xs text-text-secondary mt-1 ml-6">
            {deliveryOption?.estimatedDate}
          </div>
        </div>
      )}
      {/* Pricing Breakdown */}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary">${subtotal?.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Shipping</span>
          <span className="text-text-primary">
            {shippingCost === 0 ? 'Free' : `$${shippingCost?.toFixed(2)}`}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Tax</span>
          <span className="text-text-primary">${taxAmount?.toFixed(2)}</span>
        </div>
        
        {discountAmount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-success">Discount</span>
            <span className="text-success">-${discountAmount?.toFixed(2)}</span>
          </div>
        )}
        
        <div className="border-t border-border pt-2 mt-3">
          <div className="flex justify-between">
            <span className="font-semibold text-text-primary">Total</span>
            <span className="font-semibold text-text-primary text-lg">${total?.toFixed(2)}</span>
          </div>
        </div>
      </div>
      {/* Trust Signals */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-4 text-xs text-text-secondary">
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} className="text-success" />
            <span>Secure</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} className="text-success" />
            <span>Encrypted</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Award" size={12} className="text-success" />
            <span>Protected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;