import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Heart, Share2, Tag, DollarSign } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ReviewList from '../components/features/ReviewList';
import AIExplanationCard from '../components/features/AIExplanationCard';
import { mockAIExplanations } from '../data/mockData';
import { realAIExplanations } from '../data/aiExps';

const DishDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    getDishById, 
    getRestaurantById, 
    getReviewsForDish,
    saveDish,
    savedDishes
  } = useAppContext();
  
  const dish = getDishById(id || '');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [id]);
  
  if (!dish) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Dish not found.</p>
          <button 
            className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors"
            onClick={() => navigate('/')}
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }
  
  const restaurant = getRestaurantById(dish.restaurantId);
  const reviews = getReviewsForDish(dish.id);
  const aiExplanation = realAIExplanations[dish.id];
  const isSaved = savedDishes.some(saved => saved.id === dish.id);
  
  // Format price
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(dish.price);

  const handleSave = () => {
    saveDish(dish);
  };

  const handleShare = () => {
    // Implement share functionality
    alert('Share functionality will be implemented in a future update!');
  };

  return (
    <div className="min-h-screen pt-16 pb-16">
      <div className="container mx-auto px-4 mt-8">
        <button 
          className="mb-6 flex items-center text-gray-600 hover:text-amber-600 transition-colors"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} className="mr-1" />
          Back
        </button>
        
        {isLoading ? (
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            <div className="h-96 bg-gray-200 rounded-xl"></div>
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* Left Column - Images */}
              <div>
                <div className="rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <img 
                    src={dish.imageUrls[activeImageIndex]} 
                    alt={dish.name}
                    className="w-full h-96 object-cover transition-opacity duration-300"
                  />
                </div>
                
                {dish.imageUrls.length > 1 && (
                  <div className="flex space-x-2 overflow-x-auto pb-2">
                    {dish.imageUrls.map((img, index) => (
                      <button 
                        key={index}
                        className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                          activeImageIndex === index ? 'ring-2 ring-amber-500' : 'opacity-70'
                        }`}
                        onClick={() => setActiveImageIndex(index)}
                      >
                        <img 
                          src={img} 
                          alt={`${dish.name} thumbnail ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Right Column - Dish Details */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{dish.name}</h1>
                    
                    {restaurant && (
                      <p className="text-lg text-gray-600 mb-3">
                        from{' '}
                        <button 
                          className="text-amber-600 hover:text-amber-700 transition-colors"
                          onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                        >
                          {restaurant.name}
                        </button>
                      </p>
                    )}
                  </div>
                  
                  <div className="text-2xl font-semibold text-amber-600">{formattedPrice}</div>
                </div>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center bg-amber-100 text-amber-800 px-3 py-1.5 rounded-md">
                    <Star size={18} className="mr-1 fill-amber-500" />
                    <span className="font-semibold">{dish.rating.toFixed(1)}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button 
                      className={`flex items-center px-3 py-1.5 rounded-md transition-colors ${
                        isSaved 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600'
                      }`}
                      onClick={handleSave}
                    >
                      <Heart size={18} className={`mr-1.5 ${isSaved ? 'fill-red-500' : ''}`} />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                    
                    <button 
                      className="flex items-center px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                      onClick={handleShare}
                    >
                      <Share2 size={18} className="mr-1.5" />
                      Share
                    </button>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{dish.description}</p>
                </div>
                
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">Attributes</h2>
                  <div className="flex flex-wrap gap-2">
                    {dish.tags.map((tag, index) => (
                      <div 
                        key={index} 
                        className="flex items-center px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md"
                      >
                        <Tag size={16} className="mr-1.5 text-gray-500" />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-amber-50 p-4 rounded-lg text-center">
                    <p className="text-gray-600 text-sm mb-1">Overall Score</p>
                    <p className="text-2xl font-bold text-amber-600">{dish.overallScore.toFixed(1)}</p>
                  </div>
                  
                  <div className="bg-amber-50 p-4 rounded-lg text-center">
                    <p className="text-gray-600 text-sm mb-1">Visual Appeal</p>
                    <p className="text-2xl font-bold text-amber-600">{dish.visualAppealScore.toFixed(1)}</p>
                  </div>
                  
                  <div className="bg-amber-50 p-4 rounded-lg text-center">
                    <p className="text-gray-600 text-sm mb-1">Review Score</p>
                    <p className="text-2xl font-bold text-amber-600">{dish.reviewScore.toFixed(1)}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* AI Explanation Section */}
            {aiExplanation && (
              <section className="mb-12">
                <AIExplanationCard explanation={aiExplanation} />
              </section>
            )}
            
            {/* Reviews Section */}
            <section>
              <ReviewList reviews={reviews} />
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default DishDetailsPage;