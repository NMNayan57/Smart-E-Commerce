import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CameraControls = ({ 
  onFlipCamera, 
  onCapture, 
  onToggleLighting, 
  isLightingOn,
  isCapturing,
  className = "" 
}) => {
  return (
    <div className={`flex items-center justify-center space-x-4 ${className}`}>
      {/* Flip Camera */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onFlipCamera}
        className="bg-black/20 backdrop-blur-sm text-white hover:bg-black/30 w-12 h-12 rounded-full"
        aria-label="Flip camera"
      >
        <Icon name="RotateCcw" size={20} />
      </Button>

      {/* Capture Photo */}
      <Button
        variant="ghost"
        size="lg"
        onClick={onCapture}
        loading={isCapturing}
        className="bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white w-16 h-16 rounded-full border-4 border-white/50"
        aria-label="Capture photo"
      >
        {!isCapturing && <Icon name="Camera" size={24} />}
      </Button>

      {/* Lighting Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleLighting}
        className={`backdrop-blur-sm w-12 h-12 rounded-full ${
          isLightingOn 
            ? 'bg-yellow-500/80 text-white hover:bg-yellow-600/80' :'bg-black/20 text-white hover:bg-black/30'
        }`}
        aria-label={isLightingOn ? "Turn off lighting" : "Turn on lighting"}
      >
        <Icon name={isLightingOn ? "Lightbulb" : "LightbulbOff"} size={20} />
      </Button>
    </div>
  );
};

export default CameraControls;