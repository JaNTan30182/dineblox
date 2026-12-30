import React, { useState } from 'react';
import { Search, Utensils, Star, PieChart, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import RestaurantCard from '../components/features/RestaurantCard';
import SearchBar from '../components/features/SearchBar';
import LocationSearchBar from '../components/features/LocationSearchBar';
import PullToRefresh from '../components/mobile/PullToRefresh';
import LocationButton from '../components/mobile/LocationButton';

const SecretPageLLMTwo: React.FC = () => {
  const { 
    searchTerm, 
    setSearchTerm, 
    locationFilter, 
    setLocationFilter,
    getFilteredRestaurants,
    getAvailableLocations,
    putNewRestaurantTwo,
    isSearching,
    searchError,
    searchResult,
    processSearchResult,
    setSearchResult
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

    await putNewRestaurantTwo(searchTerm, locationFilter);
  };

  const handleRestaurantSearchEnter = (restaurantName: string) => {
    if (locationFilter.trim()) {
      putNewRestaurantTwo(restaurantName, locationFilter);
    }
  };

  const handleLocationSearchEnter = (location: string) => {
    if (searchTerm.trim()) {
      putNewRestaurantTwo(searchTerm, location);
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
          backgroundImage: 'url(https://images.pexels.com/photos/3178786/pexels-photo-3178786.jpeg)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Secret Page LLM 2<br />
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            This is the page to gather new restaurant info with complete LLM support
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
                  onClick={searchResult.error ? processSearchResult : () => window.location.reload()}
                  className="px-6 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors shadow-lg"
                >
                  {searchResult.error ? 'Show Error Details' : 'AWS is Synced!'}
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
              <p>💡Type a restaurant, city, and state to get information and update our AWS Knowledge Base. Be patient; it may take a while to process the new information. If it times out, try again until AWS syncs.</p>
              <p>-----</p>
              <p>🧠This process requires one iteration. Even if error details show up, the data should be processed after that iteration.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </PullToRefresh>
  );
};

export default SecretPageLLMTwo;