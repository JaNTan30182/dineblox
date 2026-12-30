import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  onEnterPress?: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Search...', 
  className = '',
  onEnterPress
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { restaurants } = useAppContext();

  useEffect(() => {
    // Handle clicks outside the search component
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    // Filter restaurants based on search term
    if (value.trim()) {
      const filtered = restaurants.filter(restaurant => 
        restaurant.name.toLowerCase().includes(value.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(value.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(filtered.slice(0, 5)); // Limit to 5 results
    } else {
      setSearchResults([]);
    }
  }, [value, restaurants]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onEnterPress) {
      onEnterPress(value);
    }
  };

  const clearSearch = () => {
    onChange('');
  };

  const handleRestaurantSelect = (restaurantId: string) => {
    navigate(`/restaurant/${restaurantId}`);
    setIsFocused(false);
    onChange('');
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div 
        className={`flex items-center bg-white rounded-full border overflow-hidden transition-all ${
          isFocused 
            ? 'border-amber-500 shadow-md' 
            : 'border-gray-300'
        }`}
      >
        <Search 
          size={18} 
          className="text-gray-400 ml-3" 
        />
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          className="w-full py-2 px-3 focus:outline-none text-gray-800"
        />
        {value && (
          <button 
            onClick={clearSearch}
            className="text-gray-400 hover:text-gray-600 mr-3 transition-colors"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Search results dropdown */}
      {isFocused && searchResults.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden z-10 border border-gray-200">
          {searchResults.map(restaurant => (
            <div 
              key={restaurant.id}
              className="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleRestaurantSelect(restaurant.id)}
            >
              <div 
                className="w-12 h-12 bg-gray-200 rounded-md mr-3 bg-cover bg-center"
                style={{ backgroundImage: `url(${restaurant.imageUrl})` }}
              ></div>
              <div>
                <p className="font-medium text-gray-800">{restaurant.name}</p>
                <p className="text-sm text-gray-500">{restaurant.cuisine} • {restaurant.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;