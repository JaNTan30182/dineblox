export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  address: string;
  rating: number;
  priceLevel: number;
  imageUrl: string;
}

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  imageUrls: string[];
  rating: number;
  visualAppealScore: number;
  reviewScore: number;
  overallScore: number;
  allergens?: string[];
}

export interface Review {
  id: string;
  dishId: string;
  author: string;
  rating: number;
  content: string;
  source: 'Yelp' | 'Google' | 'TripAdvisor';
  date: string;
  helpful: number;
}

export interface AIExplanation {
  dishId: string;
  text: string;
  highlights: string[];
}

export interface UserPreferences {
  id: string;
  user_id: string;
  preferred_price_range: number;
  spice_preference: number;
  preferred_cuisines: string[];
  dietary_restrictions: string[];
  created_at: string;
  updated_at: string;
}