import React from 'react';
import { Star, Info, Heart, Share2, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Dish } from '../../types';
import { useAppContext } from '../../context/AppContext';
import SwipeableCard from '../mobile/SwipeableCard';

interface DishCardProps {
  dish: Dish;
  isRecommended?: boolean;
}

const DishCard: React.FC<DishCardProps> = ({ dish, isRecommended = false }) => {
  const navigate = useNavigate();
  const { saveDish, savedDishes } = useAppContext();
  
  const isSaved = savedDishes.some(saved => saved.id === dish.id);
  
  const handleCardClick = () => {
    navigate(`/dish/${dish.id}`);
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    saveDish(dish);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert('Share functionality will be implemented in a future update!');
  };

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(dish.price);

  return (
    <SwipeableCard
      onSwipeRight={handleSaveClick}
      onSwipeLeft={() => alert('Added to not interested list!')}
      className="w-full"
    >
      <div 
        className={`relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer ${
          isRecommended ? 'border-2 border-amber-500' : ''
        }`}
        onClick={handleCardClick}
      >
        {isRecommended && (
          <div className="absolute top-3 right-3 z-20 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
            Top Pick
          </div>
        )}
        
        <div className="relative">
          <div 
            className="h-56 bg-gray-200 bg-cover bg-center"
            style={{ backgroundImage: `url(${dish.imageUrls[0]})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-4 w-full">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1 bg-white text-amber-600 px-2 py-1 rounded-md text-sm font-semibold shadow-sm">
                    <Star size={16} className="fill-amber-500" />
                    <span>{dish.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-white font-semibold text-lg">{formattedPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{dish.name}</h3>
            
            <div className="flex space-x-2">
              <button 
                className={`p-2 rounded-full transition-colors ${
                  isSaved 
                    ? 'bg-red-100 text-red-500' 
                    : 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500'
                }`}
                onClick={handleSaveClick}
                aria-label={isSaved ? 'Unsave dish' : 'Save dish'}
              >
                <Heart size={18} className={isSaved ? 'fill-red-500' : ''} />
              </button>
              
              <button 
                className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
                onClick={handleShareClick}
                aria-label="Share dish"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm line-clamp-2 mb-3">{dish.description}</p>
          
          <div className="flex flex-col space-y-2">
            <div className="flex flex-wrap gap-2">
              {dish.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index} 
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {dish.allergens && dish.allergens.length > 0 && (
              <div className="flex items-center space-x-1 text-amber-600 text-sm">
                <AlertTriangle size={14} />
                <span>Contains: {dish.allergens.join(', ')}</span>
              </div>
            )}
            
            <div className="flex justify-end">
              <button 
                className="flex items-center text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors"
                onClick={handleCardClick}
              >
                <Info size={16} className="mr-1" />
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </SwipeableCard>
  );
};

export default DishCard;