import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CapturedPhotos = ({ 
  photos = [], 
  onPhotoSelect, 
  onPhotoDelete, 
  onShare,
  selectedPhoto = null,
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePhotoClick = (photo) => {
    onPhotoSelect(photo);
  };

  const handleDeletePhoto = (photoId, e) => {
    e?.stopPropagation();
    onPhotoDelete(photoId);
  };

  const handleSharePhoto = (photo, e) => {
    e?.stopPropagation();
    onShare(photo);
  };

  if (photos?.length === 0) return null;

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-xl ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-2">
          <Icon name="Camera" size={20} className="text-gray-600" />
          <h3 className="font-medium text-gray-900">
            Captured Photos ({photos?.length})
          </h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-600 hover:text-gray-900"
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Photo Grid */}
      {(isExpanded || photos?.length <= 3) && (
        <div className="px-4 pb-4">
          <div className="grid grid-cols-3 gap-2">
            {photos?.map((photo) => (
              <div
                key={photo?.id}
                className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all ${
                  selectedPhoto?.id === photo?.id
                    ? 'ring-2 ring-accent scale-95' :'hover:scale-95'
                }`}
                onClick={() => handlePhotoClick(photo)}
              >
                <img
                  src={photo?.url}
                  alt={`Captured photo ${photo?.id}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleSharePhoto(photo, e)}
                      className="bg-white/80 text-gray-900 hover:bg-white w-8 h-8"
                    >
                      <Icon name="Share" size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleDeletePhoto(photo?.id, e)}
                      className="bg-red-500/80 text-white hover:bg-red-600 w-8 h-8"
                    >
                      <Icon name="Trash2" size={14} />
                    </Button>
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedPhoto?.id === photo?.id && (
                  <div className="absolute top-2 right-2 bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center">
                    <Icon name="Check" size={12} />
                  </div>
                )}

                {/* Timestamp */}
                <div className="absolute bottom-1 left-1 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
                  {new Date(photo.timestamp)?.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          {photos?.length > 0 && (
            <div className="flex space-x-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onShare(photos)}
                iconName="Share"
                iconPosition="left"
                className="flex-1"
              >
                Share All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => photos?.forEach(photo => onPhotoDelete(photo?.id))}
                iconName="Trash2"
                iconPosition="left"
                className="flex-1 text-red-600 hover:text-red-700"
              >
                Clear All
              </Button>
            </div>
          )}
        </div>
      )}
      {/* Collapsed View */}
      {!isExpanded && photos?.length > 3 && (
        <div className="px-4 pb-4">
          <div className="flex space-x-2">
            {photos?.slice(0, 3)?.map((photo) => (
              <div
                key={photo?.id}
                className="w-16 h-16 rounded-lg overflow-hidden cursor-pointer hover:scale-95 transition-transform"
                onClick={() => handlePhotoClick(photo)}
              >
                <img
                  src={photo?.url}
                  alt={`Captured photo ${photo?.id}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {photos?.length > 3 && (
              <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-medium">
                +{photos?.length - 3}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CapturedPhotos;