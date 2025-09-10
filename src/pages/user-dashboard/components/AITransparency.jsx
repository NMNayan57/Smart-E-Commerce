import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AITransparency = ({ aiData }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({
    personalizedRecommendations: true,
    behaviorTracking: true,
    dataSharing: false
  });

  const handlePrivacyToggle = (setting) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: !prev?.[setting]
    }));
  };

  return (
    <div className="bg-card border border-border rounded-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-accent/10 text-accent rounded-sm">
            <Icon name="Shield" size={16} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">AI Transparency</h3>
            <p className="text-sm text-text-secondary">How we personalize your experience</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          {isExpanded ? 'Less' : 'More'}
        </Button>
      </div>
      <div className="space-y-4">
        {/* AI Learning Progress */}
        <div className="p-3 bg-muted rounded-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">Learning Progress</span>
            <span className="text-sm text-accent font-semibold">{aiData?.learningProgress}%</span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div 
              className="h-2 bg-accent rounded-full transition-all duration-300"
              style={{ width: `${aiData?.learningProgress}%` }}
            />
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Based on {aiData?.dataPoints} interactions
          </p>
        </div>

        {/* Data Sources */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted rounded-sm text-center">
            <Icon name="Eye" size={16} className="text-accent mx-auto mb-1" />
            <p className="text-sm font-medium text-text-primary">{aiData?.viewedProducts}</p>
            <p className="text-xs text-text-secondary">Products Viewed</p>
          </div>
          <div className="p-3 bg-muted rounded-sm text-center">
            <Icon name="Heart" size={16} className="text-destructive mx-auto mb-1" />
            <p className="text-sm font-medium text-text-primary">{aiData?.savedItems}</p>
            <p className="text-xs text-text-secondary">Items Saved</p>
          </div>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div>
              <h4 className="font-medium text-text-primary mb-2">How Recommendations Work</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Analyze your browsing patterns and preferences</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Compare with similar users' choices</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Consider seasonal trends and inventory</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Factor in your style preferences and budget</span>
                </li>
              </ul>
            </div>

            {/* Privacy Controls */}
            <div>
              <h4 className="font-medium text-text-primary mb-3">Privacy Controls</h4>
              <div className="space-y-3">
                {Object.entries(privacySettings)?.map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-2 bg-muted rounded-sm">
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {key?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {key === 'personalizedRecommendations' && 'Show products tailored to your preferences'}
                        {key === 'behaviorTracking' && 'Track browsing patterns for better suggestions'}
                        {key === 'dataSharing' && 'Share anonymized data with partners'}
                      </p>
                    </div>
                    <button
                      onClick={() => handlePrivacyToggle(key)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        value ? 'bg-accent' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                          value ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AITransparency;