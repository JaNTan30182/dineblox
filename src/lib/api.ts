import { supabase } from './supabase';

export async function fetchRestaurantReviews(restaurantId: string) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/reviews?restaurantId=${restaurantId}`,
      {
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }

    const data = await response.json();
    return {
      yelp: data.yelp?.reviews || [],
      tripadvisor: data.tripadvisor?.data || [],
      google: data.google?.reviews || [],
    };
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return {
      yelp: [],
      tripadvisor: [],
      google: [],
    };
  }
}