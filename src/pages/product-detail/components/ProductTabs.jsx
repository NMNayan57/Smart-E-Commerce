import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('specifications');

  const tabs = [
    { id: 'specifications', label: 'Specifications', icon: 'FileText' },
    { id: 'reviews', label: 'Reviews', icon: 'Star' },
    { id: 'shipping', label: 'Shipping', icon: 'Truck' },
    { id: 'returns', label: 'Returns', icon: 'RotateCcw' }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={14}
        className={index < Math.floor(rating) ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'specifications':
        return (
          <div className="space-y-4">
            {product?.specifications && Object.entries(product?.specifications)?.map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-border last:border-b-0">
                <span className="font-medium text-text-primary capitalize">
                  {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                </span>
                <span className="text-text-secondary">{value}</span>
              </div>
            ))}
          </div>
        );

      case 'reviews':
        return (
          <div className="space-y-6">
            {/* Review Summary */}
            <div className="bg-muted rounded-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-text-primary">
                    {product?.rating?.toFixed(1)}
                  </span>
                  <div className="flex items-center space-x-1">
                    {renderStars(product?.rating)}
                  </div>
                </div>
                <span className="text-sm text-text-secondary">
                  Based on {product?.reviewCount} reviews
                </span>
              </div>
              
              {/* AI Review Summary */}
              <div className="bg-accent/10 border border-accent/20 rounded-sm p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="Zap" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-accent mb-1">AI Review Summary</p>
                    <p className="text-sm text-text-secondary">
                      Customers love the quality and comfort. Most common praise: excellent fit, 
                      durable material, and great value. Minor concerns about sizing consistency.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Individual Reviews */}
            <div className="space-y-4">
              {product?.reviews && product?.reviews?.map((review) => (
                <div key={review?.id} className="border-b border-border pb-4 last:border-b-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-text-primary">{review?.author}</span>
                      <div className="flex items-center space-x-1">
                        {renderStars(review?.rating)}
                      </div>
                    </div>
                    <span className="text-sm text-text-secondary">{review?.date}</span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {review?.comment}
                  </p>
                  {review?.verified && (
                    <div className="flex items-center space-x-1 mt-2">
                      <Icon name="CheckCircle" size={14} className="text-success" />
                      <span className="text-xs text-success">Verified Purchase</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'shipping':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-text-primary">Shipping Options</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-medium text-text-primary">Standard Shipping</p>
                      <p className="text-sm text-text-secondary">5-7 business days</p>
                    </div>
                    <span className="font-medium text-text-primary">$5.99</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-medium text-text-primary">Express Shipping</p>
                      <p className="text-sm text-text-secondary">2-3 business days</p>
                    </div>
                    <span className="font-medium text-text-primary">$12.99</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-medium text-text-primary">Next Day Delivery</p>
                      <p className="text-sm text-text-secondary">1 business day</p>
                    </div>
                    <span className="font-medium text-text-primary">$24.99</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-text-primary">Shipping Info</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Free shipping on orders over $75</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Ships within 1-2 business days</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Tracking information provided</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Signature required for orders over $200</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'returns':
        return (
          <div className="space-y-4">
            <div className="bg-muted rounded-sm p-4">
              <h4 className="font-semibold text-text-primary mb-2">30-Day Return Policy</h4>
              <p className="text-sm text-text-secondary">
                We offer a hassle-free 30-day return policy. Items must be in original condition 
                with tags attached.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-text-primary">Return Process</h4>
              <ol className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-start space-x-2">
                  <span className="bg-accent text-accent-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">1</span>
                  <span>Contact our customer service team to initiate a return</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-accent text-accent-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">2</span>
                  <span>Print the prepaid return label we'll email you</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-accent text-accent-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">3</span>
                  <span>Package the item securely and attach the return label</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-accent text-accent-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">4</span>
                  <span>Drop off at any authorized shipping location</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="bg-accent text-accent-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">5</span>
                  <span>Refund processed within 5-7 business days after we receive the item</span>
                </li>
              </ol>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                activeTab === tab?.id
                  ? 'border-accent text-accent' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Tab Content */}
      <div className="min-h-[200px]">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProductTabs;