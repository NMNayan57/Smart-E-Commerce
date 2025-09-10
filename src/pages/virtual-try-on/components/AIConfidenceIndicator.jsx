import React from 'react';
import Icon from '../../../components/AppIcon';

const AIConfidenceIndicator = ({ 
  confidence, 
  status = 'processing', 
  className = "" 
}) => {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 85) return 'text-green-600 bg-green-50';
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return 'CheckCircle';
      case 'processing':
        return 'Loader';
      case 'error':
        return 'AlertCircle';
      default:
        return 'Info';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-50';
      case 'processing':
        return 'text-blue-600 bg-blue-50';
      case 'error':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-xl p-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className={`p-1.5 rounded-lg ${getStatusColor(status)}`}>
            <Icon 
              name={getStatusIcon(status)} 
              size={16} 
              className={status === 'processing' ? 'animate-spin' : ''}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">AI Analysis</p>
            <p className="text-xs text-gray-600">
              {status === 'processing' && 'Analyzing fit...'}
              {status === 'success' && 'Analysis complete'}
              {status === 'error' && 'Analysis failed'}
            </p>
          </div>
        </div>

        {status === 'success' && confidence !== null && (
          <div className={`px-2 py-1 rounded-lg ${getConfidenceColor(confidence)}`}>
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={12} />
              <span className="text-xs font-medium">{confidence}%</span>
            </div>
          </div>
        )}
      </div>

      {status === 'success' && confidence !== null && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Confidence</span>
            <span>{confidence}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                confidence >= 85 ? 'bg-green-500' :
                confidence >= 70 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {confidence >= 85 && 'Excellent fit detection'}
            {confidence >= 70 && confidence < 85 && 'Good fit detection'}
            {confidence < 70 && 'Adjust lighting or position'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AIConfidenceIndicator;