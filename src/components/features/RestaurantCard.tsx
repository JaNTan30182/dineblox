import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, DollarSign, MapPin } from 'lucide-react';
import { Restaurant } from '../../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  // Display price level as dollar signs
  const priceLevel = Array(restaurant.priceLevel)
    .fill(0)
    .map((_, index) => <DollarSign key={index} size={16} className="text-gray-600" />);

  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
      onClick={handleClick}
    >
      <div 
        className="h-48 bg-gray-200 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${restaurant.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
          <div className="absolute bottom-0 left-0 p-4">
            <div className="flex items-center space-x-1 bg-amber-600 text-white px-2 py-1 rounded-md text-sm font-medium inline-flex">
              <Star size={14} className="fill-white" />
              <span>{restaurant.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-1 text-gray-800">{restaurant.name}</h3>
        
        <div className="flex items-center text-gray-600 mb-3">
          <span className="mr-3">{restaurant.cuisine}</span>
          <div className="flex">{priceLevel}</div>
        </div>
        
        <div className="flex items-center text-gray-500 text-sm">
          <MapPin size={16} className="mr-1" />
          <span>{restaurant.location}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;