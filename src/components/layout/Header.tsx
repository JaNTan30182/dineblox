import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Home, BookmarkCheck, Menu, X, LogOut, Settings, AlertCircle, Loader2 } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import SearchBar from '../features/SearchBar';
import LocationSearchBar from '../features/LocationSearchBar';
import PreferencesModal from '../features/PreferencesModal';
import LocationButton from '../mobile/LocationButton';
import { supabase } from '../../lib/supabase';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const { 
    searchTerm, 
    setSearchTerm, 
    locationFilter, 
    setLocationFilter,
    getAvailableLocations,
    searchRestaurantWithAWS,
    isSearching,
    searchError,
    searchResult,
    processSearchResult
  } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/' || location.pathname === '/secret' || location.pathname === '/secretllm' || location.pathname === '/secretllmtwo';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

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

  const handleLocationFound = async (latitude: number, longitude: number) => {
    try {
      // Use reverse geocoding to get city/state from coordinates
      // For now, we'll use a placeholder implementation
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
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || !isHomePage 
            ? 'bg-white shadow-md py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className={`text-2xl font-bold ${isScrolled || !isHomePage ? 'text-burgundy-800' : 'text-white'}`}>
              Dine<span className="text-amber-600">blox</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {!isHomePage && (
              <div className="flex items-center space-x-3">
                <div className="w-56">
                  <SearchBar 
                    value={searchTerm} 
                    onChange={setSearchTerm} 
                    placeholder="Search restaurants..." 
                    className="w-full"
                    onEnterPress={handleRestaurantSearchEnter}
                  />
                </div>
                <div className="w-48">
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
                  className="hidden md:block"
                />
                {isSearching && (
                  <div className="flex items-center text-amber-600">
                    <Loader2 size={18} className="animate-spin mr-1" />
                    <span className="text-sm">Searching...</span>
                  </div>
                )}
                {searchResult && !isSearching && (
                  <button
                    onClick={processSearchResult}
                    className="px-3 py-1.5 bg-amber-500 text-white text-sm rounded-md hover:bg-amber-600 transition-colors"
                  >
                    {searchResult.error ? 'Show Error' : 'Load Data'}
                  </button>
                )}
              </div>
            )}
            
            <nav className={`flex items-center space-x-6 ${isScrolled || !isHomePage ? 'text-gray-800' : 'text-white'}`}>
              <Link 
                to="/" 
                className="flex items-center space-x-1 hover:text-amber-600 transition-colors"
              >
                <Home size={18} />
                <span>Home</span>
              </Link>
              <Link 
                to="/saved" 
                className="flex items-center space-x-1 hover:text-amber-600 transition-colors"
              >
                <BookmarkCheck size={18} />
                <span>Saved</span>
              </Link>
              <button
                onClick={() => setIsPreferencesOpen(true)}
                className="flex items-center space-x-1 hover:text-amber-600 transition-colors"
              >
                <Settings size={18} />
                <span>Preferences</span>
              </button>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1 hover:text-amber-600 transition-colors"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-full focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={24} className={isScrolled || !isHomePage ? 'text-gray-800' : 'text-white'} />
            ) : (
              <Menu size={24} className={isScrolled || !isHomePage ? 'text-gray-800' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="container mx-auto px-4 py-4">
              <div className="mb-4 space-y-3">
                <SearchBar 
                  value={searchTerm} 
                  onChange={setSearchTerm} 
                  placeholder="Search restaurants..." 
                  className="w-full"
                  onEnterPress={handleRestaurantSearchEnter}
                />
                <LocationSearchBar
                  value={locationFilter}
                  onChange={setLocationFilter}
                  placeholder="City, State"
                  availableLocations={getAvailableLocations()}
                  className="w-full"
                  onEnterPress={handleLocationSearchEnter}
                />
                <div className="flex justify-center">
                  <LocationButton
                    onLocationFound={handleLocationFound}
                    className="md:hidden"
                  />
                </div>
                {isSearching && (
                  <div className="flex items-center justify-center text-amber-600 py-2">
                    <Loader2 size={18} className="animate-spin mr-2" />
                    <span className="text-sm">Searching AWS...</span>
                  </div>
                )}
                {searchResult && !isSearching && (
                  <div className="flex justify-center py-2">
                    <button
                      onClick={processSearchResult}
                      className="px-4 py-2 bg-amber-500 text-white text-sm rounded-md hover:bg-amber-600 transition-colors"
                    >
                      {searchResult.error ? 'Show Error Details' : 'Load Restaurant Data'}
                    </button>
                  </div>
                )}
              </div>
              <nav className="flex flex-col space-y-4">
                <Link 
                  to="/" 
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Home size={20} />
                  <span>Home</span>
                </Link>
                <Link 
                  to="/saved" 
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <BookmarkCheck size={20} />
                  <span>Saved Dishes</span>
                </Link>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsPreferencesOpen(true);
                  }}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded w-full text-left"
                >
                  <Settings size={20} />
                  <span>Preferences</span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded w-full text-left"
                >
                  <LogOut size={20} />
                  <span>Sign Out</span>
                </button>
              </nav>
            </div>
          </div>
        )}

        {/* Search Error Banner */}
        {searchError && (
          <div className="bg-red-50 border-b border-red-200 px-4 py-2" style={{ whiteSpace: 'pre-wrap' }}>
            <div className="container mx-auto flex items-center text-red-700">
              <AlertCircle size={16} className="mr-2" />
              <span className="text-sm">{searchError}</span>
              <button 
                onClick={() => window.location.reload()}
                className="ml-auto text-red-600 hover:text-red-800 text-sm underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </header>

      <PreferencesModal 
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
      />
    </>
  );
};

export default Header;