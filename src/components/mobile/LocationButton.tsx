import React from 'react';
import { MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useGeolocation } from '../../hooks/useGeolocation';

interface LocationButtonProps {
  onLocationFound: (latitude: number, longitude: number) => void;
  className?: string;
}

const LocationButton: React.FC<LocationButtonProps> = ({ onLocationFound, className = '' }) => {
  const { latitude, longitude, error, loading, getCurrentLocation } = useGeolocation();

  React.useEffect(() => {
    if (latitude && longitude) {
      onLocationFound(latitude, longitude);
    }
  }, [latitude, longitude, onLocationFound]);

  const handleClick = () => {
    getCurrentLocation();
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={handleClick}
        disabled={loading}
        className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
          loading
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : error
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-amber-100 text-amber-600 hover:bg-amber-200'
        }`}
        title={error || 'Use my current location'}
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : error ? (
          <AlertCircle className="w-5 h-5" />
        ) : (
          <MapPin className="w-5 h-5" />
        )}
      </button>
      
      {error && (
        <div className="absolute top-12 left-0 right-0 bg-red-50 border border-red-200 rounded-md p-2 text-xs text-red-700 z-10">
          {error}
        </div>
      )}
    </div>
  );
};

export default LocationButton;