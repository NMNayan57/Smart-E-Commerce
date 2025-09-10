import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FraudDetectionAlert = ({ alert, onDismiss, onVerify }) => {
  if (!alert) return null;

  const getAlertIcon = (level) => {
    switch (level) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'Shield';
      case 'low': return 'Info';
      default: return 'AlertCircle';
    }
  };

  const getAlertColor = (level) => {
    switch (level) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-accent';
      default: return 'text-text-secondary';
    }
  };

  const getAlertBg = (level) => {
    switch (level) {
      case 'high': return 'bg-error/10 border-error/20';
      case 'medium': return 'bg-warning/10 border-warning/20';
      case 'low': return 'bg-accent/10 border-accent/20';
      default: return 'bg-muted border-border';
    }
  };

  return (
    <div className={`border rounded-sm p-4 ${getAlertBg(alert?.level)}`}>
      <div className="flex items-start space-x-3">
        <Icon 
          name={getAlertIcon(alert?.level)} 
          size={20} 
          className={`${getAlertColor(alert?.level)} mt-0.5`} 
        />
        <div className="flex-1">
          <div className="font-medium text-text-primary mb-1">
            Security Alert - {alert?.level?.charAt(0)?.toUpperCase() + alert?.level?.slice(1)} Risk
          </div>
          <div className="text-sm text-text-secondary mb-3">
            {alert?.reason}
          </div>
          
          {alert?.details && (
            <div className="text-sm text-text-secondary mb-3">
              <strong>Details:</strong> {alert?.details}
            </div>
          )}

          <div className="flex space-x-2">
            {alert?.action === 'verification' && (
              <Button
                onClick={onVerify}
                size="sm"
                variant="outline"
                iconName="Shield"
                iconPosition="left"
              >
                Verify Identity
              </Button>
            )}
            <Button
              onClick={onDismiss}
              size="sm"
              variant="ghost"
            >
              Continue Anyway
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FraudDetectionAlert;