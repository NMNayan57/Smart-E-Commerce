import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityIndicators = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      text: 'Fraud Protected',
      description: 'AI-powered security'
    },
    {
      icon: 'Award',
      text: 'Verified Secure',
      description: 'PCI DSS compliant'
    }
  ];

  return (
    <div className="bg-muted rounded-sm p-4 mb-6">
      <div className="flex items-center justify-center space-x-6">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-2 text-sm">
            <Icon name={feature?.icon} size={16} className="text-success" />
            <div className="hidden sm:block">
              <div className="font-medium text-text-primary">{feature?.text}</div>
              <div className="text-xs text-text-secondary">{feature?.description}</div>
            </div>
            <span className="sm:hidden font-medium text-text-primary">{feature?.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityIndicators;