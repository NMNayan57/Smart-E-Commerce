import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DeliveryOptions = ({ onSelect, selectedOption }) => {
  const deliveryOptions = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      description: '5-7 business days',
      price: 0,
      icon: 'Truck',
      recommended: false,
      estimatedDate: 'September 2-4, 2025'
    },
    {
      id: 'express',
      name: 'Express Delivery',
      description: '2-3 business days',
      price: 9.99,
      icon: 'Zap',
      recommended: true,
      estimatedDate: 'August 28-29, 2025'
    },
    {
      id: 'overnight',
      name: 'Overnight Delivery',
      description: 'Next business day',
      price: 24.99,
      icon: 'Clock',
      recommended: false,
      estimatedDate: 'August 26, 2025'
    }
  ];

  const handleOptionSelect = (option) => {
    onSelect(option);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-text-primary">Delivery Options</h3>
      <div className="space-y-3">
        {deliveryOptions?.map((option) => (
          <div
            key={option?.id}
            className={`border rounded-sm p-4 cursor-pointer transition-all duration-200 ${
              selectedOption?.id === option?.id
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
            onClick={() => handleOptionSelect(option)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start space-x-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center mt-1 ${
                  selectedOption?.id === option?.id
                    ? 'border-accent bg-accent' :'border-border'
                }`}>
                  {selectedOption?.id === option?.id && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={option?.icon} size={16} className="text-accent" />
                    <span className="font-medium text-text-primary">{option?.name}</span>
                    {option?.recommended && (
                      <span className="text-xs bg-success text-success-foreground px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-text-secondary mb-1">
                    {option?.description}
                  </div>
                  <div className="text-sm font-medium text-accent">
                    Estimated delivery: {option?.estimatedDate}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-semibold text-text-primary">
                  {option?.price === 0 ? 'Free' : `$${option?.price?.toFixed(2)}`}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* AI Recommendation */}
      <div className="bg-accent/5 border border-accent/20 rounded-sm p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Sparkles" size={16} className="text-accent mt-0.5" />
          <div>
            <div className="text-sm font-medium text-text-primary mb-1">
              AI Recommendation
            </div>
            <div className="text-sm text-text-secondary">
              Based on your order urgency and cost preferences, Express Delivery offers the best balance of speed and value for your purchase.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryOptions;