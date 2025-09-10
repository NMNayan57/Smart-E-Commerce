import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';


const ShippingForm = ({ onNext, savedAddresses = [] }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showNewAddress, setShowNewAddress] = useState(savedAddresses?.length === 0);
  const [errors, setErrors] = useState({});
  const [isValidating, setIsValidating] = useState(false);

  // Mock saved addresses for demonstration
  const mockSavedAddresses = [
    {
      id: 1,
      name: 'Home',
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      isDefault: true
    },
    {
      id: 2,
      name: 'Work',
      firstName: 'John',
      lastName: 'Doe',
      address: '456 Business Ave',
      apartment: 'Suite 200',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      country: 'United States',
      isDefault: false
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/?.test(formData?.email)) newErrors.email = 'Email is invalid';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.address?.trim()) newErrors.address = 'Address is required';
    if (!formData?.city?.trim()) newErrors.city = 'City is required';
    if (!formData?.state?.trim()) newErrors.state = 'State is required';
    if (!formData?.zipCode?.trim()) newErrors.zipCode = 'ZIP code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (selectedAddress || validateForm()) {
      setIsValidating(true);
      
      // Simulate address validation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsValidating(false);
      onNext(selectedAddress || formData);
    }
  };

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
    setShowNewAddress(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Shipping Information</h2>
        
        {/* Saved Addresses */}
        {mockSavedAddresses?.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-text-primary mb-3">Choose from saved addresses</h3>
            <div className="space-y-3">
              {mockSavedAddresses?.map((address) => (
                <div
                  key={address?.id}
                  className={`border rounded-sm p-4 cursor-pointer transition-all duration-200 ${
                    selectedAddress?.id === address?.id
                      ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                  }`}
                  onClick={() => handleAddressSelect(address)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-text-primary">{address?.name}</span>
                        {address?.isDefault && (
                          <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-text-secondary">
                        <div>{address?.firstName} {address?.lastName}</div>
                        <div>{address?.address} {address?.apartment}</div>
                        <div>{address?.city}, {address?.state} {address?.zipCode}</div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      selectedAddress?.id === address?.id
                        ? 'border-accent bg-accent' :'border-border'
                    }`}>
                      {selectedAddress?.id === address?.id && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Button
              variant="outline"
              onClick={() => {
                setShowNewAddress(true);
                setSelectedAddress(null);
              }}
              className="mt-3"
              iconName="Plus"
              iconPosition="left"
            >
              Add new address
            </Button>
          </div>
        )}

        {/* New Address Form */}
        {showNewAddress && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                name="firstName"
                value={formData?.firstName}
                onChange={handleInputChange}
                error={errors?.firstName}
                required
                placeholder="Enter first name"
              />
              <Input
                label="Last Name"
                name="lastName"
                value={formData?.lastName}
                onChange={handleInputChange}
                error={errors?.lastName}
                required
                placeholder="Enter last name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
                placeholder="Enter email address"
              />
              <Input
                label="Phone"
                type="tel"
                name="phone"
                value={formData?.phone}
                onChange={handleInputChange}
                error={errors?.phone}
                required
                placeholder="Enter phone number"
              />
            </div>

            <Input
              label="Address"
              name="address"
              value={formData?.address}
              onChange={handleInputChange}
              error={errors?.address}
              required
              placeholder="Enter street address"
            />

            <Input
              label="Apartment, suite, etc. (optional)"
              name="apartment"
              value={formData?.apartment}
              onChange={handleInputChange}
              placeholder="Apartment, suite, unit, etc."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="City"
                name="city"
                value={formData?.city}
                onChange={handleInputChange}
                error={errors?.city}
                required
                placeholder="Enter city"
              />
              <Input
                label="State"
                name="state"
                value={formData?.state}
                onChange={handleInputChange}
                error={errors?.state}
                required
                placeholder="Enter state"
              />
              <Input
                label="ZIP Code"
                name="zipCode"
                value={formData?.zipCode}
                onChange={handleInputChange}
                error={errors?.zipCode}
                required
                placeholder="Enter ZIP code"
              />
            </div>

            <Button
              type="submit"
              loading={isValidating}
              className="w-full md:w-auto"
              iconName="ArrowRight"
              iconPosition="right"
            >
              {isValidating ? 'Validating Address...' : 'Continue to Payment'}
            </Button>
          </form>
        )}

        {/* Continue with selected address */}
        {selectedAddress && !showNewAddress && (
          <Button
            onClick={() => onNext(selectedAddress)}
            className="w-full md:w-auto"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Continue to Payment
          </Button>
        )}
      </div>
    </div>
  );
};

export default ShippingForm;