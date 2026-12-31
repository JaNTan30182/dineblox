import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Restaurant, Dish, Review } from '../types';
import { sampleRestaurants, sampleDishes, sampleReviews } from '../data/sampleData';
import { AWSApiService } from '../lib/awsApi';

interface AppContextType {
  restaurants: Restaurant[];
  dishes: Dish[];
  reviews: Review[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  locationFilter: string;
  setLocationFilter: (location: string) => void;
  selectedRestaurant: Restaurant | null;
  setSelectedRestaurant: (restaurant: Restaurant | null) => void;
  recommendedDish: Dish | null;
  setRecommendedDish: (dish: Dish | null) => void;
  savedDishes: Dish[];
  saveDish: (dish: Dish) => void;
  removeSavedDish: (dishId: string) => void;
  getRestaurantById: (id: string) => Restaurant | undefined;
  getDishById: (id: string) => Dish | undefined;
  getReviewsForDish: (dishId: string) => Review[];
  getReviewsForRestaurant: (id: string) => Review[];
  getFilteredRestaurants: () => Restaurant[];
  getAvailableLocations: () => string[];
  searchRestaurantWithAWS: (restaurantName: string, location: string, autoProcess?: boolean) => Promise<void>;
  putNewRestaurant: (restaurantName: string, location: string) => Promise<void>;
  putNewRestaurantTwo: (restaurantName: string, location: string) => Promise<void>;
  putNewRestaurantOld: (restaurantName: string, location: string) => Promise<void>;
  isSearching: boolean;
  searchError: string | null;
  searchResult: any | null;
  processSearchResult: () => void;
  clearSearchError: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(sampleRestaurants);
  const [dishes, setDishes] = useState<Dish[]>(sampleDishes);
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [recommendedDish, setRecommendedDish] = useState<Dish | null>(null);
  const [savedDishes, setSavedDishes] = useState<Dish[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<any | null>(null);

  const clearSearchError = () => {
    setSearchError(null);
    setSearchResult(null);
  };

  const applySearchResult = (result: any) => {
    if (!result) return;

    if (result.error) {
      // Show error message
      setSearchError(result.error);
      setSearchResult(null);
      return;
    }

    try {
      // Process successful result
      const { restaurant: newRestaurant, dishes: newDishes, reviews: newReviews } = result;
      
      console.log('Processing successful search result:', {
        restaurant: newRestaurant,
        dishCount: newDishes.length,
        reviewCount: newReviews.length
      });

      // Update state with new data
      setRestaurants(prev => {
        const existingIndex = prev.findIndex(r => r && r.id === newRestaurant.id);
        if (existingIndex >= 0) {
          // Update existing restaurant
          const updated = [...prev];
          updated[existingIndex] = newRestaurant;
          console.log('Updated existing restaurant');
          return updated;
        } else {
          // Add new restaurant
          console.log('Added new restaurant');
          return [...prev, newRestaurant];
        }
      });

      setDishes(prev => {
        // Remove existing dishes for this restaurant and add new ones
        const filtered = prev.filter(dish => dish.restaurantId !== newRestaurant.id);
        const updated = [...filtered, ...newDishes];
        console.log(`Updated dishes: removed ${prev.length - filtered.length}, added ${newDishes.length}`);
        return updated;
      });

      setReviews(prev => {
        // Remove existing reviews for dishes from this restaurant and add new ones
        const dishIds = newDishes.map(dish => dish.id);
        const filtered = prev.filter(review => !dishIds.includes(review.dishId));
        const updated = [...filtered, ...newReviews];
        console.log(`Updated reviews: removed ${prev.length - filtered.length}, added ${newReviews.length}`);
        return updated;
      });

      // Clear search terms and show success
      setSearchTerm('');
      setLocationFilter('');
      setSearchResult(null);
      
      console.log('Restaurant data successfully loaded from AWS:', newRestaurant.name);
      
    } catch (error) {
      console.error('Error processing search result:', error);
      setSearchError('Failed to process search result');
      setSearchResult(null);
    }
  };

  const saveDish = (dish: Dish) => {
    setSavedDishes(prev => {
      const isSaved = prev.some(saved => saved.id === dish.id);
      if (isSaved) {
        return prev.filter(saved => saved.id !== dish.id);
      }
      return [...prev, dish];
    });
  };

  const removeSavedDish = (dishId: string) => {
    setSavedDishes(prev => prev.filter(dish => dish.id !== dishId));
  };

  const getRestaurantById = (id: string) => {
    return restaurants.find(restaurant => restaurant.id === id);
  };

  const getDishById = (id: string) => {
    return dishes.find(dish => dish.id === id);
  };

  const getReviewsForDish = (dishId: string) => {
    return reviews.filter(review => review.dishId === dishId);
  };

  const getReviewsForRestaurant = (id: string) => {
    return reviews.filter(review => review.dishId.substring(1, 4) === id.substring(1, 4));
  };

  const getFilteredRestaurants = () => {
    let filtered = restaurants;

    // Apply search term filter
    if (searchTerm) {
      filtered = filtered.filter(restaurant => 
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply location filter
    if (locationFilter) {
      filtered = filtered.filter(restaurant => 
        restaurant.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    return filtered;
  };

  const getAvailableLocations = () => {
    const locations = restaurants.map(restaurant => restaurant.location);
    return Array.from(new Set(locations)).sort();
  };

  const searchRestaurantWithAWS = async (restaurantName: string, location: string, autoProcess = false) => {
    setIsSearching(true);
    setSearchError(null);

    try {
      console.log('Starting AWS restaurant search:', { restaurantName, location });

      // Validate inputs
      const validation = AWSApiService.validateSearchInputs(restaurantName, location);
      
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      console.log('Input validation passed:', validation);

      // Make API call to AWS
      let response = await AWSApiService.searchRestaurant({
        restaurantName: restaurantName.trim(),
        cityName: validation.cityName!,
        stateAbbreviation: validation.stateAbbreviation!
      });

      console.log('AWS API response received:', response);

      // Check if response contains valid restaurant data
      if (!response || !response.restaurant) {
        response = JSON.parse(response);
      }

      const newRestaurant = response.restaurant;
      
      // Validate that the restaurant has required properties
      if (!newRestaurant.id || !newRestaurant.name) {
        console.error('Invalid restaurant data:', newRestaurant);
        const invalidResult = { error: 'Invalid restaurant data: Missing required fields (id or name)' };
        if (autoProcess) {
          applySearchResult(invalidResult);
        } else {
          setSearchResult(invalidResult);
        }
        return;
      }

      const newDishes = (response.dishes || []).map(dish => ({
        ...dish,
        restaurantId: newRestaurant.id
      }));
      const newReviews = response.reviews || [];

      const result = {
        restaurant: newRestaurant,
        dishes: newDishes,
        reviews: newReviews
      };

      if (autoProcess) {
        applySearchResult(result);
      } else {
        // Store the result for manual processing
        setSearchResult(result);
      }
      
    } catch (error) {
      console.error('AWS restaurant search failed:', error);
      
      let errorMessage = 'Failed to search restaurant';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      // Add helpful context for common issues
      if (errorMessage.includes('500')) {
        errorMessage += '\n\nThis is a backend server error. The issue is with the AWS Lambda function or API Gateway configuration, not the frontend application.';
      }
      
      const failureResult = { error: errorMessage };
      if (autoProcess) {
        applySearchResult(failureResult);
      } else {
        // Store the error for manual processing
        setSearchResult(failureResult);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const processSearchResult = () => applySearchResult(searchResult);

  const putNewRestaurant = async (restaurantName: string, location: string) => {
    setIsSearching(true);
    setSearchError(null);

    try {
      console.log('Starting AWS restaurant search:', { restaurantName, location });

      // Validate inputs
      const validation = AWSApiService.validateSearchInputs(restaurantName, location);
      
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      console.log('Input validation passed:', validation);

      // Make API call to AWS
      let response = await AWSApiService.searchNewRestaurant({
        restaurantName: restaurantName.trim(),
        cityName: validation.cityName!,
        stateAbbreviation: validation.stateAbbreviation!
      });

      console.log('AWS API response received:', response);
      console.log('Search completed successfully, awaiting user confirmation');
      setSearchResult({ type: "Success" });
    } catch (error) {
      console.error('AWS restaurant search failed:', error);
      
      let errorMessage = 'Failed to search restaurant';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      // Add helpful context for common issues
      if (errorMessage.includes('500')) {
        errorMessage += '\n\nThis is a backend server error. The issue is with the AWS Lambda function or API Gateway configuration, not the frontend application.';
      }
      
      // Store the error for manual processing
      setSearchResult({ error: errorMessage });
    } finally {
      setIsSearching(false);
    }
  };

  const putNewRestaurantTwo = async (restaurantName: string, location: string) => {
    setIsSearching(true);
    setSearchError(null);

    try {
      console.log('Starting AWS restaurant search:', { restaurantName, location });

      // Validate inputs
      const validation = AWSApiService.validateSearchInputs(restaurantName, location);
      
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      console.log('Input validation passed:', validation);

      // Make API call to AWS
      let response = await AWSApiService.searchNewRestaurantTwo({
        restaurantName: restaurantName.trim(),
        cityName: validation.cityName!,
        stateAbbreviation: validation.stateAbbreviation!
      });

      console.log('AWS API response received:', response);
      console.log('Search completed successfully, awaiting user confirmation');
      setSearchResult({ type: "Success" });
    } catch (error) {
      console.error('AWS restaurant search failed:', error);
      
      let errorMessage = 'Failed to search restaurant';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      // Add helpful context for common issues
      if (errorMessage.includes('500')) {
        errorMessage += '\n\nThis is a backend server error. The issue is with the AWS Lambda function or API Gateway configuration, not the frontend application.';
      }
      
      // Store the error for manual processing
      setSearchResult({ error: errorMessage });
    } finally {
      setIsSearching(false);
    }
  };

  const putNewRestaurantOld = async (restaurantName: string, location: string) => {
    setIsSearching(true);
    setSearchError(null);

    try {
      console.log('Starting AWS restaurant search:', { restaurantName, location });

      // Validate inputs
      const validation = AWSApiService.validateSearchInputs(restaurantName, location);
      
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      console.log('Input validation passed:', validation);

      // Make API call to AWS
      let response = await AWSApiService.searchNewRestaurantOld({
        restaurantName: restaurantName.trim(),
        cityName: validation.cityName!,
        stateAbbreviation: validation.stateAbbreviation!
      });

      console.log('AWS API response received:', response);
      console.log('Search completed successfully, awaiting user confirmation');
      setSearchResult({ type: "Success" });
    } catch (error) {
      console.error('AWS restaurant search failed:', error);
      
      let errorMessage = 'Failed to search restaurant';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      // Add helpful context for common issues
      if (errorMessage.includes('500')) {
        errorMessage += '\n\nThis is a backend server error. The issue is with the AWS Lambda function or API Gateway configuration, not the frontend application.';
      }
      
      // Store the error for manual processing
      setSearchResult({ error: errorMessage });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        restaurants,
        dishes,
        reviews,
        searchTerm,
        setSearchTerm,
        locationFilter,
        setLocationFilter,
        selectedRestaurant,
        setSelectedRestaurant,
        recommendedDish,
        setRecommendedDish,
        savedDishes,
        saveDish,
        removeSavedDish,
        getRestaurantById,
        getDishById,
        getReviewsForDish,
        getReviewsForRestaurant,
        getFilteredRestaurants,
        getAvailableLocations,
        searchRestaurantWithAWS,
        putNewRestaurant,
        putNewRestaurantTwo,
        putNewRestaurantOld,
        isSearching,
        searchError,
        searchResult,
        processSearchResult,
        clearSearchError
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}