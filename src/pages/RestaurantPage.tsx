import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, ArrowLeft, DollarSign, Filter } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import DishCard from '../components/features/DishCard';
import ReviewList from '../components/features/ReviewList';
import AIExplanationCard from '../components/features/AIExplanationCard';
import { mockAIExplanations } from '../data/mockData';
import { realAIExplanations } from '../data/aiExps';
import BottomSheet from '../components/mobile/BottomSheet';

interface FilterOptions {
  category: string;
  priceRange: string;
  dietary: string[];
}

const RestaurantPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    getRestaurantById,
    getReviewsForRestaurant,
    dishes, 
    setSelectedRestaurant,
    setRecommendedDish
  } = useAppContext();
  
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: '',
    priceRange: '',
    dietary: []
  });
  
  const restaurant = getRestaurantById(id || '');
  const reviews = getReviewsForRestaurant(restaurant.id);

  // Get all dishes for this restaurant
  const allRestaurantDishes = dishes.filter(dish => dish.restaurantId === id);
  
  // Apply filters to dishes
  const restaurantDishes = allRestaurantDishes.filter(dish => {
    const matchesCategory = !filters.category || dish.category === filters.category;
    const matchesPriceRange = !filters.priceRange || (() => {
      switch (filters.priceRange) {
        case 'under-15': return dish.price < 15;
        case '15-25': return dish.price >= 15 && dish.price <= 25;
        case 'over-25': return dish.price > 25;
        default: return true;
      }
    })();
    const matchesDietary = filters.dietary.length === 0 || 
      filters.dietary.every(tag => dish.tags.includes(tag));
    
    return matchesCategory && matchesPriceRange && matchesDietary;
  });
  
  // Get unique categories from dishes
  const categories = Array.from(new Set(allRestaurantDishes.map(dish => dish.category)));
  
  // Get the dish with the highest score
  const topDish = [...restaurantDishes].sort((a, b) => b.secretScore - a.secretScore)[0];
  let topDishExplanation = null;
  
  if (topDish) {
    let newHighlights = [];
    newHighlights.push('Delicious food taste');
    newHighlights.push('Authentic preparation');
    newHighlights.push('Perfect texture');
    newHighlights.push('Excellent food presentation');
      
    realAIExplanations[topDish.id] = {dishId: topDish.id, text: 'The ' + topDish.name + ' at ' + restaurant.name + ' is one of the best dishes available in the restaurant, boasting some reviews and ' + topDish.imageUrls.length + ' professional photo(s). With all the highlights specified, most, if not all of the reviews claim that the dish is stunning, and they would want to try it again.', highlights: newHighlights};

    topDishExplanation = realAIExplanations[topDish.id];
  }

  useEffect(() => {
    if (restaurant) {
      setSelectedRestaurant(restaurant);
      
      if (topDish) {
        setRecommendedDish(topDish);
      }
      
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1200);
      
      return () => clearTimeout(timer);
    } else {
      navigate('/');
    }
  }, [id, restaurant, topDish, navigate, setSelectedRestaurant, setRecommendedDish]);

  const handleFilterChange = (type: keyof FilterOptions, value: string | string[]) => {
    setFilters(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      priceRange: '',
      dietary: []
    });
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Restaurant not found.</p>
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

  const priceLevel = Array(restaurant.priceLevel)
    .fill(0)
    .map((_, index) => <DollarSign key={index} size={16} className="text-amber-600" />);

  if (allRestaurantDishes.length < 1) {
    return (
      <div className="min-h-screen pt-16 pb-16">
        <div 
          className="h-64 md:h-80 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${restaurant.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex flex-col justify-end">
            <div className="container mx-auto px-4 pb-6">
              <button 
                className="mb-4 flex items-center text-white hover:text-amber-300 transition-colors"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={20} className="mr-1" />
                Back
              </button>
              
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center bg-amber-500 text-white px-2 py-1 rounded-md text-sm font-medium">
                  <Star size={16} className="mr-1 fill-white" />
                  <span>{restaurant.rating.toFixed(1)}</span>
                </div>
                
                <div className="flex items-center bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-md text-sm">
                  {restaurant.cuisine}
                </div>
                
                <div className="flex items-center bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-md text-sm">
                  {priceLevel}
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{restaurant.name}</h1>
              
              <div className="flex items-center text-gray-200">
                <MapPin size={18} className="mr-1" />
                <span>{restaurant.address}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-8">
          {isLoading ? (
            <div className="py-12">
              <div className="animate-pulse space-y-8">
                <div className="h-8 bg-gray-200 rounded w-1/4"></div>
                <div className="h-64 bg-gray-200 rounded-xl"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* All Reviews Section */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <ReviewList reviews={reviews} />
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    );
  } else {
    return (
      <div className="min-h-screen pt-16 pb-16">
        <div 
          className="h-64 md:h-80 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${restaurant.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex flex-col justify-end">
            <div className="container mx-auto px-4 pb-6">
              <button 
                className="mb-4 flex items-center text-white hover:text-amber-300 transition-colors"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={20} className="mr-1" />
                Back
              </button>
              
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center bg-amber-500 text-white px-2 py-1 rounded-md text-sm font-medium">
                  <Star size={16} className="mr-1 fill-white" />
                  <span>{restaurant.rating.toFixed(1)}</span>
                </div>
                
                <div className="flex items-center bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-md text-sm">
                  {restaurant.cuisine}
                </div>
                
                <div className="flex items-center bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-md text-sm">
                  {priceLevel}
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{restaurant.name}</h1>
              
              <div className="flex items-center text-gray-200">
                <MapPin size={18} className="mr-1" />
                <span>{restaurant.address}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-8">
          {isLoading ? (
            <div className="py-12">
              <div className="animate-pulse space-y-8">
                <div className="h-8 bg-gray-200 rounded w-1/4"></div>
                <div className="h-64 bg-gray-200 rounded-xl"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Top Recommendation Section */}
              {topDish && topDishExplanation && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Top Recommendation</h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <DishCard dish={topDish} isRecommended={true} />
                    </div>
                    
                    <div>
                      <AIExplanationCard explanation={topDishExplanation} />
                    </div>
                  </div>
                </section>
              )}
              
              {/* All Dishes Section */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">All Dish Items</h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="hidden md:flex items-center px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      <Filter size={18} className="mr-2" />
                      Filters
                    </button>
                    <button
                      onClick={() => setShowMobileFilters(true)}
                      className="md:hidden flex items-center px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      <Filter size={18} className="mr-2" />
                      Filters
                    </button>
                  </div>
                </div>
  
                {/* Filters Panel */}
                {showFilters && (
                  <div className="bg-gray-50 p-6 rounded-xl mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Category Filter */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category
                        </label>
                        <select
                          value={filters.category}
                          onChange={(e) => handleFilterChange('category', e.target.value)}
                          className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                        >
                          <option value="">All Categories</option>
                          {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
  
                      {/* Price Range Filter */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price Range
                        </label>
                        <select
                          value={filters.priceRange}
                          onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                          className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                        >
                          <option value="">All Prices</option>
                          <option value="under-15">Under $15</option>
                          <option value="15-25">$15 - $25</option>
                          <option value="over-25">Over $25</option>
                        </select>
                      </div>
  
                      {/* Dietary Preferences */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Dietary Preferences
                        </label>
                        <div className="space-y-2">
                          {['vegetarian', 'spicy', 'healthy'].map(option => (
                            <label key={option} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={filters.dietary.includes(option)}
                                onChange={(e) => {
                                  const newDietary = e.target.checked
                                    ? [...filters.dietary, option]
                                    : filters.dietary.filter(item => item !== option);
                                  handleFilterChange('dietary', newDietary);
                                }}
                                className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                              />
                              <span className="ml-2 text-gray-700 capitalize">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
  
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={clearFilters}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Clear Filters
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Mobile Filters Bottom Sheet */}
                <BottomSheet
                  isOpen={showMobileFilters}
                  onClose={() => setShowMobileFilters(false)}
                  title="Filter Dishes"
                  snapPoints={[60, 90]}
                >
                  <div className="space-y-6">
                    {/* Category Filter */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={filters.category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                      >
                        <option value="">All Categories</option>
                        {categories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
  
                    {/* Price Range Filter */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price Range
                      </label>
                      <select
                        value={filters.priceRange}
                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                      >
                        <option value="">All Prices</option>
                        <option value="under-15">Under $15</option>
                        <option value="15-25">$15 - $25</option>
                        <option value="over-25">Over $25</option>
                      </select>
                    </div>
  
                    {/* Dietary Preferences */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dietary Preferences
                      </label>
                      <div className="space-y-3">
                        {['vegetarian', 'spicy', 'healthy'].map(option => (
                          <label key={option} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={filters.dietary.includes(option)}
                              onChange={(e) => {
                                const newDietary = e.target.checked
                                  ? [...filters.dietary, option]
                                  : filters.dietary.filter(item => item !== option);
                                handleFilterChange('dietary', newDietary);
                              }}
                              className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                            />
                            <span className="ml-3 text-gray-700 capitalize">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
  
                    <div className="flex justify-between pt-4">
                      <button
                        onClick={clearFilters}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Clear Filters
                      </button>
                      <button
                        onClick={() => setShowMobileFilters(false)}
                        className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors"
                      >
                        Apply Filters
                      </button>
                    </div>
                  </div>
                </BottomSheet>
                
                {restaurantDishes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {restaurantDishes.map(dish => (
                      <DishCard key={dish.id} dish={dish} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">No dishes match your selected filters.</p>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    );
  }
  
};

export default RestaurantPage;