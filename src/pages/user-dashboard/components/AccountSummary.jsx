import React from 'react';
import Icon from '../../../components/AppIcon';

const AccountSummary = ({ loyaltyPoints, savedPayments, profileCompletion }) => {
  const getCompletionColor = (percentage) => {
    if (percentage >= 80) return 'text-success bg-success';
    if (percentage >= 60) return 'text-warning bg-warning';
    return 'text-destructive bg-destructive';
  };

  return (
    <div className="bg-card border border-border rounded-md p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Account Summary</h3>
      <div className="space-y-4">
        {/* Loyalty Points */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 text-accent rounded-sm">
              <Icon name="Star" size={16} />
            </div>
            <div>
              <p className="font-medium text-text-primary">Loyalty Points</p>
              <p className="text-sm text-text-secondary">Earn more with purchases</p>
            </div>
          </div>
          <span className="text-xl font-bold text-accent">{loyaltyPoints?.toLocaleString()}</span>
        </div>

        {/* Saved Payment Methods */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 text-success rounded-sm">
              <Icon name="CreditCard" size={16} />
            </div>
            <div>
              <p className="font-medium text-text-primary">Payment Methods</p>
              <p className="text-sm text-text-secondary">Secure & encrypted</p>
            </div>
          </div>
          <span className="text-xl font-bold text-text-primary">{savedPayments}</span>
        </div>

        {/* Profile Completion */}
        <div className="p-3 bg-muted rounded-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-sm ${getCompletionColor(profileCompletion)}/10 ${getCompletionColor(profileCompletion)?.split(' ')?.[0]}`}>
                <Icon name="User" size={16} />
              </div>
              <div>
                <p className="font-medium text-text-primary">Profile Completion</p>
                <p className="text-sm text-text-secondary">Complete for better recommendations</p>
              </div>
            </div>
            <span className={`text-sm font-semibold ${getCompletionColor(profileCompletion)?.split(' ')?.[0]}`}>
              {profileCompletion}%
            </span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getCompletionColor(profileCompletion)?.split(' ')?.[1]}`}
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSummary;