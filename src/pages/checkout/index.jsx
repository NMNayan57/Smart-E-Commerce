import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CheckoutProgress from './components/CheckoutProgress';
import SecurityIndicators from './components/SecurityIndicators';
import ShippingForm from './components/ShippingForm';
import DeliveryOptions from './components/DeliveryOptions';
import PaymentForm from './components/PaymentForm';
import OrderSummary from './components/OrderSummary';
import OrderReview from './components/OrderReview';
import FraudDetectionAlert from './components/FraudDetectionAlert';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const Checkout = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState(null);
  const [deliveryOption, setDeliveryOption] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [fraudAlert, setFraudAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock fraud detection
  useEffect(() => {
    // Simulate AI fraud detection running in background
    const fraudCheck = setTimeout(() => {
      // Random fraud alert for demo (20% chance)
      if (Math.random() < 0.2) {
        setFraudAlert({
          level: 'medium',
          reason: 'Multiple failed payment attempts detected from this IP',
          details: 'Our AI system has flagged this transaction for additional security verification.',
          action: 'verification'
        });
      }
    }, 3000);

    return () => clearTimeout(fraudCheck);
  }, []);

  const handleShippingNext = (data) => {
    setShippingInfo(data);
    setCurrentStep(2);
  };

  const handleDeliverySelect = (option) => {
    setDeliveryOption(option);
  };

  const handlePaymentNext = (data) => {
    setPaymentInfo(data);
    setCurrentStep(3);
  };

  const handleOrderComplete = async () => {
    setIsLoading(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Navigate to success page or user dashboard
    navigate('/user-dashboard', { 
      state: { 
        orderComplete: true,
        orderNumber: 'ORD-' + Math.random()?.toString(36)?.substr(2, 9)?.toUpperCase()
      }
    });
  };

  const handleBackToCart = () => {
    navigate('/product-catalog');
  };

  const handleFraudDismiss = () => {
    setFraudAlert(null);
  };

  const handleFraudVerify = () => {
    // In a real app, this would trigger verification flow
    console.log('Starting fraud verification...');
    setFraudAlert(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16">
        <CheckoutProgress currentStep={currentStep} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Security Indicators */}
          <SecurityIndicators />

          {/* Fraud Detection Alert */}
          {fraudAlert && (
            <div className="mb-6">
              <FraudDetectionAlert
                alert={fraudAlert}
                onDismiss={handleFraudDismiss}
                onVerify={handleFraudVerify}
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-surface border border-border rounded-sm p-6">
                {currentStep === 1 && (
                  <>
                    <ShippingForm onNext={handleShippingNext} />
                    {shippingInfo && (
                      <div className="mt-6 pt-6 border-t border-border">
                        <DeliveryOptions
                          onSelect={handleDeliverySelect}
                          selectedOption={deliveryOption}
                        />
                        {deliveryOption && (
                          <div className="mt-6">
                            <Button
                              onClick={() => setCurrentStep(2)}
                              iconName="ArrowRight"
                              iconPosition="right"
                            >
                              Continue to Payment
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {currentStep === 2 && (
                  <PaymentForm
                    onNext={handlePaymentNext}
                    onBack={() => setCurrentStep(1)}
                  />
                )}

                {currentStep === 3 && (
                  <OrderReview
                    shippingInfo={shippingInfo}
                    paymentInfo={paymentInfo}
                    deliveryOption={deliveryOption}
                    onBack={() => setCurrentStep(2)}
                    onComplete={handleOrderComplete}
                  />
                )}
              </div>

              {/* Back to Cart */}
              <div className="mt-6 text-center">
                <Button
                  variant="ghost"
                  onClick={handleBackToCart}
                  iconName="ArrowLeft"
                  iconPosition="left"
                  className="text-text-secondary hover:text-text-primary"
                >
                  Back to Shopping
                </Button>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <OrderSummary
                items={[]}
                shipping={deliveryOption ? deliveryOption.price : 0}
                tax={0}
                deliveryOption={deliveryOption}
                discount={0}
              />

              {/* Help Section */}
              <div className="mt-6 bg-surface border border-border rounded-sm p-4">
                <h4 className="font-medium text-text-primary mb-3 flex items-center">
                  <Icon name="HelpCircle" size={16} className="mr-2" />
                  Need Help?
                </h4>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <Icon name="Phone" size={14} />
                    <span>1-800-SUPPORT</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MessageCircle" size={14} />
                    <button 
                      onClick={() => navigate('/ai-chat-assistant')}
                      className="text-accent hover:underline"
                    >
                      Chat with AI Assistant
                    </button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Mail" size={14} />
                    <span>support@aicommercehub.com</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 bg-surface border border-border rounded-sm p-4">
                <h4 className="font-medium text-text-primary mb-3">
                  Your Purchase is Protected
                </h4>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={14} className="text-success" />
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Truck" size={14} className="text-success" />
                    <span>Free returns on all orders</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Award" size={14} className="text-success" />
                    <span>1-year warranty included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;