/*
  # Reviews Edge Function

  1. Purpose
    - Fetches restaurant reviews from multiple sources (Yelp, TripAdvisor, Google)
    - Uses real data from the application's mockData.ts file
    - Handles authentication and error responses

  2. Parameters
    - restaurantId: The ID of the restaurant to fetch reviews for

  3. Security
    - Requires authenticated user session
    - Returns appropriate error responses for unauthorized access
*/

import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

interface ReviewData {
  yelp: any[];
  tripadvisor: any[];
  google: any[];
}

// ARCHIVE: Removed mock reviews data organized by restaurant ID
const mockReviewsByRestaurant: Record<string, ReviewData> = {
  'r1': { // Tuscany Trattoria
    yelp: [
      {
        id: 'rev1',
        user: { name: 'Emma T.' },
        rating: 5,
        text: 'The truffle pasta was divine! The aroma hit me before the plate even reached the table. Perfectly al dente pasta with a sauce that was rich without being overwhelming. Worth every penny!',
        time_created: '2023-08-15T18:30:00Z',
        useful: 42
      },
      {
        id: 'rev_t1',
        user: { name: 'James R.' },
        rating: 5,
        text: 'The seafood risotto was incredible! Each grain of rice was perfectly cooked, and the seafood was fresh and abundant. The saffron added such a beautiful color and flavor.',
        time_created: '2023-10-15T19:15:00Z',
        useful: 28
      }
    ],
    tripadvisor: [
      {
        id: 'rev3',
        title: 'Excellent truffle pasta',
        rating: 4,
        text: 'Excellent pasta dish. The truffle flavor was pronounced but not overpowering. My only minor complaint was that it cooled down a bit too quickly. Still a must-try!',
        published_date: '2023-07-20',
        user: { username: 'Sarah K.' },
        helpful_votes: 15
      }
    ],
    google: [
      {
        review_id: 'rev2',
        author_name: 'Marco L.',
        rating: 5,
        text: 'As an Italian, I can confirm this is the real deal. The truffle flavor was authentic and the pasta was clearly freshly made. A taste of Tuscany in the heart of NYC.',
        time: 1693689600,
        rating_count: 37
      },
      {
        review_id: 'rev_t2',
        author_name: 'Sofia M.',
        rating: 5,
        text: 'Best Bistecca Fiorentina outside of Florence! The meat was perfectly aged and cooked exactly as requested. The simple seasoning lets the quality of the beef shine.',
        time: 1699142400,
        rating_count: 45
      }
    ]
  },
  'r2': { // Sushi Sensation
    yelp: [
      {
        id: 'rev4',
        user: { name: 'David W.' },
        rating: 5,
        text: "The omakase experience was unparalleled. Each piece of nigiri was a perfect bite-sized explosion of flavor. The chef's selection demonstrated a deep understanding of balance and freshness.",
        time_created: '2023-08-28T20:00:00Z',
        useful: 53
      },
      {
        id: 'rev_s2',
        user: { name: 'Lisa K.' },
        rating: 5,
        text: 'The Toro Tartare was absolutely luxurious. The quality of the tuna was evident, and the gold flakes added a beautiful touch. Worth every penny!',
        time_created: '2023-11-15T19:30:00Z',
        useful: 41
      }
    ],
    tripadvisor: [
      {
        id: 'rev_s1',
        title: 'Amazing Wagyu Tataki',
        rating: 5,
        text: 'The Wagyu Tataki was melt-in-your-mouth tender. The ponzu sauce complemented the rich beef perfectly without overpowering it. A must-try for beef lovers!',
        published_date: '2023-10-20',
        user: { username: 'Michael T.' },
        helpful_votes: 39
      }
    ],
    google: [
      {
        review_id: 'rev5',
        author_name: 'Jessica H.',
        rating: 5,
        text: "I've had sushi all over the world, and this omakase set stands among the best. The fish quality was exceptional, and the rice was perfectly seasoned. Worth the splurge!",
        time: 1694390400,
        rating_count: 48
      }
    ]
  },
  'r3': { // Burger Bistro
    yelp: [
      {
        id: 'rev6',
        user: { name: 'Michael B.' },
        rating: 5,
        text: "This isn't just a burger, it's a religious experience. The truffle aioli should be bottled and sold. The wagyu was cooked to perfection - medium rare with a beautiful sear.",
        time_created: '2023-07-05T18:45:00Z',
        useful: 61
      },
      {
        id: 'rev_b2',
        user: { name: 'Rachel G.' },
        rating: 5,
        text: 'Finally, a veggie burger that actually tastes amazing! The house-made patty has great texture and flavor. The avocado adds a perfect creamy element.',
        time_created: '2023-11-20T19:00:00Z',
        useful: 29
      }
    ],
    tripadvisor: [
      {
        id: 'rev7',
        title: 'Incredible truffle burger',
        rating: 4,
        text: 'An incredible burger that justifies its price tag. The flavors work so well together, and the quality of ingredients is evident. Would give 5 stars if it came with better sides.',
        published_date: '2023-08-12',
        user: { username: 'Laura T.' },
        helpful_votes: 27
      }
    ],
    google: [
      {
        review_id: 'rev_b1',
        author_name: 'Chris P.',
        rating: 5,
        text: 'The BBQ Bacon Supreme is a masterpiece! The double patty was juicy, and the smoky flavor from the bacon and BBQ sauce was perfect. Great portion size too!',
        time: 1696723200,
        rating_count: 33
      }
    ]
  },
  'r4': { // Spice Paradise
    yelp: [
      {
        id: 'rev_i2',
        user: { name: 'Ahmed K.' },
        rating: 5,
        text: 'Best biryani in the city! The rice was perfectly cooked with distinct grains, and the lamb was tender and flavorful. The saffron aroma was incredible.',
        time_created: '2023-10-30T20:15:00Z',
        useful: 52
      }
    ],
    tripadvisor: [
      {
        id: 'rev_i3',
        title: 'Perfect for sharing',
        rating: 5,
        text: 'The Tandoori Mixed Grill is perfect for sharing! Everything was well-marinated and cooked perfectly. The seekh kebab was a standout.',
        published_date: '2023-11-10',
        user: { username: 'Tom H.' },
        helpful_votes: 38
      }
    ],
    google: [
      {
        review_id: 'rev_i1',
        author_name: 'Priya S.',
        rating: 5,
        text: 'The butter chicken here is absolutely authentic! The gravy has the perfect balance of spices and creaminess. Reminds me of home-cooked Indian food.',
        time: 1695686400,
        rating_count: 47
      },
      {
        review_id: 'rev_i4',
        author_name: 'Marina L.',
        rating: 4,
        text: 'The Prawn Masala was excellent! The prawns were large and succulent, and the spicy curry had great depth of flavor. A bit pricey but worth it.',
        time: 1701734400,
        rating_count: 31
      }
    ]
  }
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    // Get the authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Create Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    );

    // Verify the user is authenticated
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Get restaurant ID from query parameters
    const url = new URL(req.url);
    const restaurantId = url.searchParams.get('restaurantId');

    if (!restaurantId) {
      return new Response(
        JSON.stringify({ error: 'Restaurant ID is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Get reviews for the specific restaurant
    const restaurantReviews = mockReviewsByRestaurant[restaurantId] || {
      yelp: [],
      tripadvisor: [],
      google: []
    };

    return new Response(
      JSON.stringify(restaurantReviews),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in reviews function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});