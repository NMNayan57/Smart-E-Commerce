import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const OrderReview = ({ shippingInfo, paymentInfo, deliveryOption, onBack, onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [fraudAlert, setFraudAlert] = useState(null);
  const [showVerification, setShowVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  // Mock fraud detection
  const handleCompleteOrder = async () => {
    setIsProcessing(true);
    
    // Simulate AI fraud detection
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate fraud alert (random for demo)
    const shouldTriggerFraud = Math.random() < 0.3;
    
    if (shouldTriggerFraud) {
      setFraudAlert({
        level: 'medium',
        reason: 'Unusual payment pattern detected',
        action: 'verification'
      });
      setShowVerification(true);
      setIsProcessing(false);
      return;
    }
    
    setIsProcessing(false);
    onComplete();
  };

  const handleVerification = async () => {
    if (verificationCode === '123456') {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsProcessing(false);
      onComplete();
    } else {
      alert('Invalid verification code. Please use: 123456');
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address?.address} ${address?.apartment ? address?.apartment + ', ' : ''}${address?.city}, ${address?.state} ${address?.zipCode}`;
  };

  const formatPaymentMethod = (payment) => {
    if (!payment) return '';
    if (payment?.method === 'card') {
      if (payment?.card?.last4) {
        return `•••• •••• •••• ${payment?.card?.last4}`;
      }
      return `•••• •••• •••• ${payment?.card?.cardNumber?.slice(-4) || '****'}`;
    }
    return payment?.method;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Review Your Order</h2>
        
        {/* Fraud Alert */}
        {fraudAlert && (
          <div className="bg-warning/10 border border-warning/20 rounded-sm p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
              <div className="flex-1">
                <div className="font-medium text-text-primary mb-1">
                  Security Verification Required
                </div>
                <div className="text-sm text-text-secondary mb-3">
                  {fraudAlert?.reason}. For your security, please verify your identity.
                </div>
                {showVerification && (
                  <div className="space-y-3">
                    <div className="text-sm text-text-primary">
                      Enter verification code sent to your phone: <strong>123456</strong>
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e?.target?.value)}
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 border border-border rounded-sm text-sm"
                        maxLength={6}
                      />
                      <Button
                        onClick={handleVerification}
                        loading={isProcessing}
                        size="sm"
                      >
                        Verify
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Order Details */}
        <div className="space-y-6">
          {/* Shipping Information */}
          <div className="bg-muted rounded-sm p-4">
            <h3 className="font-medium text-text-primary mb-3 flex items-center">
              <Icon name="Truck" size={16} className="mr-2" />
              Shipping Information
            </h3>
            <div className="text-sm text-text-secondary space-y-1">
              <div>{shippingInfo?.firstName} {shippingInfo?.lastName}</div>
              <div>{formatAddress(shippingInfo)}</div>
              <div>{shippingInfo?.phone}</div>
              <div>{shippingInfo?.email}</div>
            </div>
          </div>

          {/* Delivery Option */}
          {deliveryOption && (
            <div className="bg-muted rounded-sm p-4">
              <h3 className="font-medium text-text-primary mb-3 flex items-center">
                <Icon name={deliveryOption?.icon} size={16} className="mr-2" />
                Delivery Method
              </h3>
              <div className="text-sm text-text-secondary space-y-1">
                <div className="font-medium text-text-primary">{deliveryOption?.name}</div>
                <div>{deliveryOption?.description}</div>
                <div>Estimated delivery: {deliveryOption?.estimatedDate}</div>
                <div className="font-medium text-text-primary">
                  {deliveryOption?.price === 0 ? 'Free' : `$${deliveryOption?.price?.toFixed(2)}`}
                </div>
              </div>
            </div>
          )}

          {/* Payment Information */}
          <div className="bg-muted rounded-sm p-4">
            <h3 className="font-medium text-text-primary mb-3 flex items-center">
              <Icon name="CreditCard" size={16} className="mr-2" />
              Payment Method
            </h3>
            <div className="text-sm text-text-secondary">
              <div className="font-medium text-text-primary">
                {formatPaymentMethod(paymentInfo)}
              </div>
              {paymentInfo?.method === 'card' && paymentInfo?.card?.cardholderName && (
                <div>{paymentInfo?.card?.cardholderName}</div>
              )}
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="bg-surface border border-border rounded-sm p-4">
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 text-accent border-border rounded focus:ring-accent mt-0.5"
                required
              />
              <label htmlFor="terms" className="text-sm text-text-secondary">
                I agree to the{' '}
                <a href="#" className="text-accent hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-accent hover:underline">Privacy Policy</a>
              </label>
            </div>
          </div>

          {/* Guest Account Creation */}
          <div className="bg-accent/5 border border-accent/20 rounded-sm p-4">
            <div className="flex items-start space-x-3">
              <Icon name="User" size={16} className="text-accent mt-0.5" />
              <div>
                <div className="text-sm font-medium text-text-primary mb-1">
                  Create an account for faster checkout
                </div>
                <div className="text-sm text-text-secondary mb-3">
                  Save your information, track orders, and get personalized recommendations.
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="createAccount"
                    className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                  />
                  <label htmlFor="createAccount" className="text-sm text-text-secondary">
                    Yes, create my account
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            iconName="ArrowLeft"
            iconPosition="left"
            className="sm:w-auto"
            disabled={isProcessing}
          >
            Back to Payment
          </Button>
          <Button
            onClick={handleCompleteOrder}
            loading={isProcessing}
            className="sm:flex-1"
            iconName="ShoppingCart"
            iconPosition="left"
            disabled={showVerification && !verificationCode}
          >
            {isProcessing ? 'Processing Order...' : 'Complete Order'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderReview;