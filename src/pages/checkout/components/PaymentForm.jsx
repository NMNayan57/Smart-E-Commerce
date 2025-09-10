import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PaymentForm = ({ onNext, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [selectedCard, setSelectedCard] = useState(null);
  const [showNewCard, setShowNewCard] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    saveCard: false
  });
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock saved cards
  const savedCards = [
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2027',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false
    }
  ];

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'CreditCard' },
    { id: 'paypal', name: 'PayPal', icon: 'Wallet' },
    { id: 'apple', name: 'Apple Pay', icon: 'Smartphone' },
    { id: 'google', name: 'Google Pay', icon: 'Smartphone' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setCardData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateCardForm = () => {
    const newErrors = {};
    
    if (!cardData?.cardNumber?.replace(/\s/g, '')) {
      newErrors.cardNumber = 'Card number is required';
    } else if (cardData?.cardNumber?.replace(/\s/g, '')?.length < 16) {
      newErrors.cardNumber = 'Card number is invalid';
    }
    
    if (!cardData?.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    }
    
    if (!cardData?.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (cardData?.cvv?.length < 3) {
      newErrors.cvv = 'CVV is invalid';
    }
    
    if (!cardData?.cardholderName?.trim()) {
      newErrors.cardholderName = 'Cardholder name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (paymentMethod === 'card' && !selectedCard && !validateCardForm()) {
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    onNext({
      method: paymentMethod,
      card: selectedCard || cardData
    });
  };

  const formatCardNumber = (value) => {
    const v = value?.replace(/\s+/g, '')?.replace(/[^0-9]/gi, '');
    const matches = v?.match(/\d{4,16}/g);
    const match = matches && matches?.[0] || '';
    const parts = [];
    for (let i = 0, len = match?.length; i < len; i += 4) {
      parts?.push(match?.substring(i, i + 4));
    }
    if (parts?.length) {
      return parts?.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e?.target?.value);
    setCardData(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  const getCardIcon = (type) => {
    switch (type) {
      case 'visa': return 'CreditCard';
      case 'mastercard': return 'CreditCard';
      default: return 'CreditCard';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Payment Method</h2>
        
        {/* Payment Method Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {paymentMethods?.map((method) => (
            <button
              key={method?.id}
              type="button"
              onClick={() => setPaymentMethod(method?.id)}
              className={`p-3 border rounded-sm text-center transition-all duration-200 ${
                paymentMethod === method?.id
                  ? 'border-accent bg-accent/5 text-accent' :'border-border text-text-secondary hover:border-accent/50'
              }`}
            >
              <Icon name={method?.icon} size={20} className="mx-auto mb-1" />
              <div className="text-xs font-medium">{method?.name}</div>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {paymentMethod === 'card' && (
            <div className="space-y-4">
              {/* Saved Cards */}
              {savedCards?.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-3">Saved Cards</h3>
                  <div className="space-y-3 mb-4">
                    {savedCards?.map((card) => (
                      <div
                        key={card?.id}
                        className={`border rounded-sm p-4 cursor-pointer transition-all duration-200 ${
                          selectedCard?.id === card?.id
                            ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                        }`}
                        onClick={() => {
                          setSelectedCard(card);
                          setShowNewCard(false);
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Icon name={getCardIcon(card?.type)} size={20} className="text-accent" />
                            <div>
                              <div className="font-medium text-text-primary">
                                •••• •••• •••• {card?.last4}
                              </div>
                              <div className="text-sm text-text-secondary">
                                Expires {card?.expiryMonth}/{card?.expiryYear}
                              </div>
                            </div>
                            {card?.isDefault && (
                              <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedCard?.id === card?.id
                              ? 'border-accent bg-accent' :'border-border'
                          }`}>
                            {selectedCard?.id === card?.id && (
                              <div className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowNewCard(true);
                      setSelectedCard(null);
                    }}
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Add new card
                  </Button>
                </div>
              )}

              {/* New Card Form */}
              {(showNewCard || savedCards?.length === 0) && (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-primary">Card Information</h3>
                  
                  <Input
                    label="Card Number"
                    name="cardNumber"
                    value={cardData?.cardNumber}
                    onChange={handleCardNumberChange}
                    error={errors?.cardNumber}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date"
                      name="expiryDate"
                      value={cardData?.expiryDate}
                      onChange={handleInputChange}
                      error={errors?.expiryDate}
                      placeholder="MM/YY"
                      maxLength={5}
                      required
                    />
                    <Input
                      label="CVV"
                      name="cvv"
                      value={cardData?.cvv}
                      onChange={handleInputChange}
                      error={errors?.cvv}
                      placeholder="123"
                      maxLength={4}
                      required
                    />
                  </div>

                  <Input
                    label="Cardholder Name"
                    name="cardholderName"
                    value={cardData?.cardholderName}
                    onChange={handleInputChange}
                    error={errors?.cardholderName}
                    placeholder="Enter name on card"
                    required
                  />

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="saveCard"
                      name="saveCard"
                      checked={cardData?.saveCard}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                    />
                    <label htmlFor="saveCard" className="text-sm text-text-secondary">
                      Save this card for future purchases
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {paymentMethod !== 'card' && (
            <div className="bg-muted rounded-sm p-6 text-center">
              <Icon name="ExternalLink" size={24} className="mx-auto mb-2 text-accent" />
              <div className="text-sm text-text-secondary">
                You will be redirected to complete your payment with {paymentMethods?.find(m => m?.id === paymentMethod)?.name}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              iconName="ArrowLeft"
              iconPosition="left"
              className="sm:w-auto"
            >
              Back to Shipping
            </Button>
            <Button
              type="submit"
              loading={isProcessing}
              className="sm:flex-1"
              iconName="ArrowRight"
              iconPosition="right"
            >
              {isProcessing ? 'Processing...' : 'Continue to Review'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;