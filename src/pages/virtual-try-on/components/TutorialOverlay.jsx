import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TutorialOverlay = ({ 
  isVisible = false, 
  onClose, 
  productType = 'lipstick',
  className = "" 
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = {
    lipstick: [
      {
        title: "Position Your Face",
        description: "Center your face in the camera view with good lighting",
        icon: "User",
        tips: ["Face the camera directly", "Ensure even lighting", "Remove any face coverings"]
      },
      {
        title: "Keep Still",
        description: "Hold steady while the AI analyzes your lip shape",
        icon: "Target",
        tips: ["Minimize head movement", "Keep lips relaxed", "Look directly at camera"]
      },
      {
        title: "Try Different Colors",
        description: "Swipe through colors to see how they look on you",
        icon: "Palette",
        tips: ["Use color selector below", "Compare multiple shades", "Save your favorites"]
      }
    ],
    tshirt: [
      {
        title: "Stand in Frame",
        description: "Position yourself so your torso is visible in the camera",
        icon: "User",
        tips: ["Stand 3-4 feet from camera", "Ensure good lighting", "Wear fitted clothing"]
      },
      {
        title: "Strike a Pose",
        description: "Try different poses to see how the t-shirt fits",
        icon: "Camera",
        tips: ["Arms at sides or raised", "Turn slightly for side view", "Keep movements slow"]
      },
      {
        title: "Check the Fit",
        description: "Use size selector to find your perfect fit",
        icon: "Ruler",
        tips: ["Try different sizes", "Check shoulder alignment", "Verify length"]
      }
    ]
  };

  const steps = tutorialSteps?.[productType] || tutorialSteps?.lipstick;

  const handleNext = () => {
    if (currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isVisible) return null;

  const currentStepData = steps?.[currentStep];

  return (
    <div className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 ${className}`}>
      <div className="bg-white rounded-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent to-accent/80 text-white p-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name={currentStepData?.icon} size={32} />
          </div>
          <h2 className="text-xl font-bold mb-2">{currentStepData?.title}</h2>
          <p className="text-white/90">{currentStepData?.description}</p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Tips for best results:</h3>
            <ul className="space-y-2">
              {currentStepData?.tips?.map((tip, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Step {currentStep + 1} of {steps?.length}</span>
              <span>{Math.round(((currentStep + 1) / steps?.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps?.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button
              variant="ghost"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip Tutorial
            </Button>
            
            <div className="flex space-x-2">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  iconName="ChevronLeft"
                  iconPosition="left"
                >
                  Back
                </Button>
              )}
              
              <Button
                variant="default"
                onClick={handleNext}
                iconName={currentStep === steps?.length - 1 ? "Check" : "ChevronRight"}
                iconPosition="right"
              >
                {currentStep === steps?.length - 1 ? "Get Started" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialOverlay;