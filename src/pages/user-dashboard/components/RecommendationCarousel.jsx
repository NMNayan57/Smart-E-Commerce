import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationCarousel = ({ recommendations, title, subtitle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.max(0, recommendations?.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-accent';
    if (confidence >= 50) return 'text-warning';
    return 'text-text-secondary';
  };

  return (
    <div className="bg-card border border-border rounded-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <p className="text-sm text-text-secondary">{subtitle}</p>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="w-8 h-8"
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
            className="w-8 h-8"
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-300 ease-smart"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {recommendations?.map((item) => (
            <div key={item?.id} className="flex-shrink-0 w-1/3 px-2">
              <Link to={`/product-detail/${item?.id}`} className="block group">
                <div className="bg-muted rounded-sm overflow-hidden mb-3 aspect-square">
                  <Image
                    src={item?.image}
                    alt={item?.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium text-sm text-text-primary line-clamp-2 group-hover:text-accent transition-colors">
                    {item?.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-text-primary">
                      ${item?.price}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Icon name="Zap" size={12} className={getConfidenceColor(item?.confidence)} />
                      <span className={`text-xs ${getConfidenceColor(item?.confidence)}`}>
                        {item?.confidence}%
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary line-clamp-1">
                    {item?.reason}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationCarousel;