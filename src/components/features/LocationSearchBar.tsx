import React, { useState, useRef, useEffect } from 'react';
import { MapPin, X } from 'lucide-react';

interface LocationSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  availableLocations: string[];
  onEnterPress?: (location: string) => void;
}

const LocationSearchBar: React.FC<LocationSearchBarProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Search by city...', 
  className = '',
  availableLocations,
  onEnterPress
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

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
    // Filter locations based on search term
    if (value.trim()) {
      const filtered = availableLocations.filter(location => 
        location.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredLocations(filtered.slice(0, 5)); // Limit to 5 results
    } else {
      setFilteredLocations([]);
    }
  }, [value, availableLocations]);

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

  const handleLocationSelect = (location: string) => {
    onChange(location);
    setIsFocused(false);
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
        <MapPin 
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
            aria-label="Clear location search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Location results dropdown */}
      {isFocused && filteredLocations.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden z-10 border border-gray-200">
          {filteredLocations.map((location, index) => (
            <div 
              key={index}
              className="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleLocationSelect(location)}
            >
              <MapPin size={16} className="text-gray-400 mr-3" />
              <span className="text-gray-800">{location}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationSearchBar;