import React, { useState } from 'react';
import { Search, Utensils, Star, PieChart, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import RestaurantCard from '../components/features/RestaurantCard';
import SearchBar from '../components/features/SearchBar';
import LocationSearchBar from '../components/features/LocationSearchBar';
import PullToRefresh from '../components/mobile/PullToRefresh';
import LocationButton from '../components/mobile/LocationButton';

const HomePage: React.FC = () => {
  const { 
    searchTerm, 
    setSearchTerm, 
    locationFilter, 
    setLocationFilter,
    getFilteredRestaurants,
    getAvailableLocations,
    searchRestaurantWithAWS,
    isSearching,
    searchError,
    searchResult,
    processSearchResult
  } = useAppContext();
  const [activeTab, setActiveTab] = useState('popular');
  const navigate = useNavigate();

  const filteredRestaurants = getFilteredRestaurants();

  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    if (activeTab === 'popular') {
      return b.rating - a.rating;
    } else if (activeTab === 'new') {
      return Math.random() - 0.5; // Simulating "new" sorting
    }
    return 0;
  });

  const handleSearchEnter = async () => {
    if (!searchTerm.trim() || !locationFilter.trim()) {
      return; // Don't search if either field is empty
    }

    await searchRestaurantWithAWS(searchTerm, locationFilter);
  };

  const handleRestaurantSearchEnter = (restaurantName: string) => {
    if (locationFilter.trim()) {
      searchRestaurantWithAWS(restaurantName, locationFilter);
    }
  };

  const handleLocationSearchEnter = (location: string) => {
    if (searchTerm.trim()) {
      searchRestaurantWithAWS(searchTerm, location);
    }
  };

  const handleRefresh = async () => {
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    window.location.reload();
  };

  const handleLocationFound = async (latitude: number, longitude: number) => {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      const data = await response.json();
      
      if (data.city && data.principalSubdivisionCode) {
        const location = `${data.city}, ${data.principalSubdivisionCode}`;
        setLocationFilter(location);
      }
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  return (
    <PullToRefresh onRefresh={handleRefresh} className="pt-16 flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] bg-cover bg-center flex items-center" 
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Perfect Dish<br />Every Time
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Dineblox uses AI to help you discover the best food item in a menu at any restaurant, based on real reviews and photos.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex-1">
                <SearchBar 
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Search for a restaurant..."
                  className="w-full"
                  onEnterPress={handleRestaurantSearchEnter}
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1 sm:w-64">
                  <LocationSearchBar
                    value={locationFilter}
                    onChange={setLocationFilter}
                    placeholder="City, State"
                    availableLocations={getAvailableLocations()}
                    className="w-full"
                    onEnterPress={handleLocationSearchEnter}
                  />
                </div>
                <LocationButton
                  onLocationFound={handleLocationFound}
                  className="flex-shrink-0"
                />
              </div>
            </div>

            {/* Search Status */}
            {isSearching && (
              <div className="flex items-center justify-center text-white bg-black/30 backdrop-blur-sm rounded-lg py-3 px-4 mb-4">
                <Loader2 size={20} className="animate-spin mr-2" />
                <span>Searching AWS for restaurant data...</span>
              </div>
            )}

            {/* Search Result Button */}
            {searchResult && !isSearching && (
              <div className="flex justify-center mb-4">
                <button
                  onClick={processSearchResult}
                  className="px-6 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors shadow-lg"
                >
                  {searchResult.error ? 'Show Error Details' : 'Load Restaurant Data'}
                </button>
              </div>
            )}

            {searchError && (
              <div className="flex items-center justify-center text-red-200 bg-red-900/30 backdrop-blur-sm rounded-lg py-3 px-4 mb-4">
                <AlertCircle size={20} className="mr-2" />
                <span>{searchError}</span>
              </div>
            )}

            {/* Search Instructions */}
            {!searchResult && (
              <div className="text-sm text-gray-300 bg-black/20 backdrop-blur-sm rounded-lg py-2 px-4">
              <p>💡Type a restaurant, city, and state and AWS will search for it to add to the site</p>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How Dineblox Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-amber-50 p-6 rounded-xl text-center transition-transform hover:scale-105 duration-300">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Search & Select</h3>
              <p className="text-gray-600">Find your restaurant and location with our intuitive search system powered by AWS.</p>
            </div>
            
            <div className="bg-amber-50 p-6 rounded-xl text-center transition-transform hover:scale-105 duration-300">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PieChart size={32} className="text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">AI Analysis</h3>
              <p className="text-gray-600">Our algorithms analyze reviews, photos, and dish popularity using Amazon Bedrock AI.</p>
            </div>
            
            <div className="bg-amber-50 p-6 rounded-xl text-center transition-transform hover:scale-105 duration-300">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils size={32} className="text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Enjoy Your Meal</h3>
              <p className="text-gray-600">Order with confidence knowing you've chosen the best dish on the menu.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Restaurants Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800" id="explore">Explore Restaurants</h2>
            
            <div className="flex bg-white rounded-lg p-1 shadow-sm">
              <button 
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'popular' 
                    ? 'bg-amber-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab('popular')}
              >
                Popular
              </button>
              
              <button 
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'new' 
                    ? 'bg-amber-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab('new')}
              >
                New
              </button>
            </div>
          </div>
          
          {/* Active Filters Display */}
          {(searchTerm || locationFilter) && (
            <div className="mb-6 flex flex-wrap gap-2">
              {searchTerm && (
                <div className="flex items-center bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                  <Search size={14} className="mr-1" />
                  <span>"{searchTerm}"</span>
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="ml-2 hover:text-amber-900"
                  >
                  </button>
                </div>
              )}
              {locationFilter && (
                <div className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  <MapPin size={14} className="mr-1" />
                  <span>{locationFilter}</span>
                  <button 
                    onClick={() => setLocationFilter('')}
                    className="ml-2 hover:text-blue-900"
                  >
                  </button>
                </div>
              )}
            </div>
          )}
          
          {sortedRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
              <p className="text-gray-600 mb-4">No restaurants found matching your search criteria.</p>
              <div className="flex justify-center space-x-4">
                {searchTerm && (
                  <button 
                    className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors"
                    onClick={() => setSearchTerm('')}
                  >
                    Clear Search
                  </button>
                )}
                {locationFilter && (
                  <button 
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                    onClick={() => setLocationFilter('')}
                  >
                    Clear Location
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-burgundy-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to find your perfect dish?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Never waste your order on a disappointing meal again. Let Dineblox guide your culinary journey with AWS-powered AI.
          </p>
          <button 
            className="px-6 py-3 bg-amber-500 text-white rounded-lg text-lg font-semibold hover:bg-amber-600 transition-colors shadow-lg"
            onClick={() => {
              document.querySelector('input')?.focus();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Start Exploring
          </button>
        </div>
      </section>
    </PullToRefresh>
  );
};

export default HomePage;