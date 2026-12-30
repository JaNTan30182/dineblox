interface RestaurantSearchRequest {
  restaurantName: string;
  cityName: string;
  stateAbbreviation: string;
}

interface RestaurantSearchResponse {
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    location: string;
    address: string;
    rating: number;
    priceLevel: number;
    imageUrl: string;
  };
  reviews: Array<{
    id: string;
    dishId: string;
    author: string;
    rating: number;
    content: string;
    source: string;
    date: string;
    helpful: number;
  }>;
  dishes: Array<{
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
    secretScore: number;
  }>;
}

export class AWSApiService {
  private static readonly API_GATEWAY_URL = import.meta.env.VITE_AWS_API_GATEWAY_URL;
  private static readonly API_GATEWAY_URL_TWO = import.meta.env.VITE_AWS_API_GATEWAY_URL_TWO;
  
  static async searchRestaurant(request: RestaurantSearchRequest): Promise<RestaurantSearchResponse> {
    if (!this.API_GATEWAY_URL) {
      throw new Error('AWS API Gateway URL not configured. Please set VITE_AWS_API_GATEWAY_URL in your environment variables.');
    }

    try {  
      console.log('Making AWS API request:', {
        url: `${this.API_GATEWAY_URL}/Dineblox-Restaurant-Data`,
        request
      });

      const response = await fetch(`${this.API_GATEWAY_URL}/Dineblox-Restaurant-Data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(request),
      });

      console.log('AWS API response status:', response.status);
      console.log('AWS API response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        let errorMessage = `AWS API request failed with status ${response.status}`;
        let errorDetails = '';

        try {
          const errorData = await response.json();
          console.log('AWS API error response body:', errorData);
          
          if (errorData.message) {
            errorMessage = errorData.message;
          }
          
          if (errorData.errorType || errorData.stackTrace) {
            errorDetails = `\nError Type: ${errorData.errorType || 'Unknown'}\nStack Trace: ${errorData.stackTrace || 'Not available'}`;
          }
        } catch (parseError) {
          // If we can't parse the error response as JSON, try to get it as text
          try {
            const errorText = await response.text();
            console.log('AWS API error response text:', errorText);
            errorDetails = `\nResponse body: ${errorText}`;
          } catch (textError) {
            console.log('Could not parse error response:', textError);
            errorDetails = '\nCould not parse error response from AWS API';
          }
        }

        // Provide specific guidance based on status code
        if (response.status === 500) {
          errorMessage = 'AWS backend server error (500). The restaurant does not exist.';
        } else if (response.status === 502) {
          errorMessage = 'AWS API Gateway configuration error (502). The Lambda function may have returned an invalid response.';
        } else if (response.status === 503) {
          errorMessage = 'AWS service temporarily unavailable (503). Please try again in a few moments.';
        } else if (response.status === 404) {
          errorMessage = 'AWS API endpoint not found (404). Please verify your API Gateway configuration.';
        }

        throw new Error(errorMessage + errorDetails);
      }

      const data = await response.json();
      console.log('AWS API successful response:', data);
      return data as RestaurantSearchResponse;
    } catch (error) {
      console.error('AWS API Gateway request failed:', error);
      
      // If it's a network error, provide more specific guidance
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Could not connect to AWS API. Please check your internet connection and API Gateway URL configuration.');
      }
      
      throw error;
    }
  }

  static async searchNewRestaurant(request: RestaurantSearchRequest): Promise<RestaurantSearchResponse> {
    if (!this.API_GATEWAY_URL_TWO) {
      throw new Error('AWS API Gateway URL not configured. Please set VITE_AWS_API_GATEWAY_URL_TWO in your environment variables.');
    }
    
    console.log('Making AWS API request:', {
      url: `${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCalls`,
      request
    });

    const response = await fetch(`${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCalls`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(request),
    });

    console.log('AWS API response status:', response.status);
    console.log('AWS API response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      let errorMessage = `AWS API request failed with status ${response.status}`;
      let errorDetails = '';

      try {
        const errorData = await response.json();
        console.log('AWS API error response body:', errorData);
        
        if (errorData.message) {
          errorMessage = errorData.message;
        }
        
        if (errorData.errorType || errorData.stackTrace) {
          errorDetails = `\nError Type: ${errorData.errorType || 'Unknown'}\nStack Trace: ${errorData.stackTrace || 'Not available'}`;
        }
      } catch (parseError) {
        // If we can't parse the error response as JSON, try to get it as text
        try {
          const errorText = await response.text();
          console.log('AWS API error response text:', errorText);
          errorDetails = `\nResponse body: ${errorText}`;
        } catch (textError) {
          console.log('Could not parse error response:', textError);
          errorDetails = '\nCould not parse error response from AWS API';
        }
      }

      // Provide specific guidance based on status code
      if (response.status === 500) {
        errorMessage = 'AWS backend timeout (500).';
      } else if (response.status === 502) {
        errorMessage = 'AWS API Gateway configuration error (502). The Lambda function may have returned an invalid response.';
      } else if (response.status === 503) {
        errorMessage = 'AWS service temporarily unavailable (503). Please try again in a few moments.';
      } else if (response.status === 404) {
        errorMessage = 'AWS API endpoint not found (404). Please verify your API Gateway configuration.';
      }

      throw new Error(errorMessage + errorDetails);
    }
  }

  static async searchNewRestaurantTwo(request: RestaurantSearchRequest): Promise<RestaurantSearchResponse> {
    if (!this.API_GATEWAY_URL_TWO) {
      throw new Error('AWS API Gateway URL not configured. Please set VITE_AWS_API_GATEWAY_URL_TWO in your environment variables.');
    }
    
    console.log('Making AWS API request:', {
      url: `${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCallsTwo`,
      request
    });

    const response = await fetch(`${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCallsTwo`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(request),
    });

    console.log('AWS API response status:', response.status);
    console.log('AWS API response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      let errorMessage = `AWS API request failed with status ${response.status}`;
      let errorDetails = '';

      try {
        const errorData = await response.json();
        console.log('AWS API error response body:', errorData);
        
        if (errorData.message) {
          errorMessage = errorData.message;
        }
        
        if (errorData.errorType || errorData.stackTrace) {
          errorDetails = `\nError Type: ${errorData.errorType || 'Unknown'}\nStack Trace: ${errorData.stackTrace || 'Not available'}`;
        }
      } catch (parseError) {
        // If we can't parse the error response as JSON, try to get it as text
        try {
          const errorText = await response.text();
          console.log('AWS API error response text:', errorText);
          errorDetails = `\nResponse body: ${errorText}`;
        } catch (textError) {
          console.log('Could not parse error response:', textError);
          errorDetails = '\nCould not parse error response from AWS API';
        }
      }

      // Provide specific guidance based on status code
      if (response.status === 500) {
        errorMessage = 'AWS backend timeout (500).';
      } else if (response.status === 502) {
        errorMessage = 'AWS API Gateway configuration error (502). The Lambda function may have returned an invalid response.';
      } else if (response.status === 503) {
        errorMessage = 'AWS service temporarily unavailable (503). Please try again in a few moments.';
      } else if (response.status === 404) {
        errorMessage = 'AWS API endpoint not found (404). Please verify your API Gateway configuration.';
      }

      throw new Error(errorMessage + errorDetails);
    }
  }

  static async searchNewRestaurantOld(request: RestaurantSearchRequest): Promise<RestaurantSearchResponse> {
    if (!this.API_GATEWAY_URL_TWO) {
      throw new Error('AWS API Gateway URL not configured. Please set VITE_AWS_API_GATEWAY_URL_TWO in your environment variables.');
    }
    
    console.log('Making AWS API request:', {
      url: `${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCallsOld`,
      request
    });

    const response = await fetch(`${this.API_GATEWAY_URL_TWO}/AllDinebloxSiteCallsOld`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(request),
    });

    console.log('AWS API response status:', response.status);
    console.log('AWS API response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      let errorMessage = `AWS API request failed with status ${response.status}`;
      let errorDetails = '';

      try {
        const errorData = await response.json();
        console.log('AWS API error response body:', errorData);
        
        if (errorData.message) {
          errorMessage = errorData.message;
        }
        
        if (errorData.errorType || errorData.stackTrace) {
          errorDetails = `\nError Type: ${errorData.errorType || 'Unknown'}\nStack Trace: ${errorData.stackTrace || 'Not available'}`;
        }
      } catch (parseError) {
        // If we can't parse the error response as JSON, try to get it as text
        try {
          const errorText = await response.text();
          console.log('AWS API error response text:', errorText);
          errorDetails = `\nResponse body: ${errorText}`;
        } catch (textError) {
          console.log('Could not parse error response:', textError);
          errorDetails = '\nCould not parse error response from AWS API';
        }
      }

      // Provide specific guidance based on status code
      if (response.status === 500) {
        errorMessage = 'AWS backend timeout (500).';
      } else if (response.status === 502) {
        errorMessage = 'AWS API Gateway configuration error (502). The Lambda function may have returned an invalid response.';
      } else if (response.status === 503) {
        errorMessage = 'AWS service temporarily unavailable (503). Please try again in a few moments.';
      } else if (response.status === 404) {
        errorMessage = 'AWS API endpoint not found (404). Please verify your API Gateway configuration.';
      }

      throw new Error(errorMessage + errorDetails);
    }
  }

  static validateSearchInputs(restaurantName: string, location: string): {
    isValid: boolean;
    cityName?: string;
    stateAbbreviation?: string;
    error?: string;
  } {
    if (!restaurantName.trim()) {
      return { isValid: false, error: 'Restaurant name is required' };
    }

    if (!location.trim()) {
      return { isValid: false, error: 'City and state are required' };
    }

    // Parse location format: "City, ST" or "City, State"
    const locationParts = location.split(',').map(part => part.trim());
    
    if (locationParts.length !== 2) {
      return { isValid: false, error: 'Location must be in format: City, State' };
    }

    const [cityName, stateInput] = locationParts;
    
    if (!cityName) {
      return { isValid: false, error: 'City name is required' };
    }

    // Convert state name to abbreviation if needed
    const stateAbbreviation = this.getStateAbbreviation(stateInput);
    
    if (!stateAbbreviation) {
      return { isValid: false, error: 'Invalid state name or abbreviation' };
    }

    return {
      isValid: true,
      cityName,
      stateAbbreviation
    };
  }

  private static getStateAbbreviation(stateInput: string): string | null {
    const stateMap: Record<string, string> = {
      // State abbreviations (already correct)
      'AL': 'AL', 'AK': 'AK', 'AZ': 'AZ', 'AR': 'AR', 'CA': 'CA', 'CO': 'CO', 'CT': 'CT', 'DE': 'DE', 'FL': 'FL', 'GA': 'GA',
      'HI': 'HI', 'ID': 'ID', 'IL': 'IL', 'IN': 'IN', 'IA': 'IA', 'KS': 'KS', 'KY': 'KY', 'LA': 'LA', 'ME': 'ME', 'MD': 'MD',
      'MA': 'MA', 'MI': 'MI', 'MN': 'MN', 'MS': 'MS', 'MO': 'MO', 'MT': 'MT', 'NE': 'NE', 'NV': 'NV', 'NH': 'NH', 'NJ': 'NJ',
      'NM': 'NM', 'NY': 'NY', 'NC': 'NC', 'ND': 'ND', 'OH': 'OH', 'OK': 'OK', 'OR': 'OR', 'PA': 'PA', 'RI': 'RI', 'SC': 'SC',
      'SD': 'SD', 'TN': 'TN', 'TX': 'TX', 'UT': 'UT', 'VT': 'VT', 'VA': 'VA', 'WA': 'WA', 'WV': 'WV', 'WI': 'WI', 'WY': 'WY',
      'DC': 'DC',
      // Title case
      'Al': 'AL', 'Ak': 'AK', 'Az': 'AZ', 'Ar': 'AR', 'Ca': 'CA', 'Co': 'CO', 'Ct': 'CT', 'De': 'DE', 'Fl': 'FL', 'Ga': 'GA',
      'Hi': 'HI', 'Id': 'ID', 'Il': 'IL', 'In': 'IN', 'Ia': 'IA', 'Ks': 'KS', 'Ky': 'KY', 'La': 'LA', 'Me': 'ME', 'Md': 'MD',
      'Ma': 'MA', 'Mi': 'MI', 'Mn': 'MN', 'Ms': 'MS', 'Mo': 'MO', 'Mt': 'MT', 'Ne': 'NE', 'Nv': 'NV', 'Nh': 'NH', 'Nj': 'NJ',
      'Nm': 'NM', 'Ny': 'NY', 'Nc': 'NC', 'Nd': 'ND', 'Oh': 'OH', 'Ok': 'OK', 'Or': 'OR', 'Pa': 'PA', 'Ri': 'RI', 'Sc': 'SC',
      'Sd': 'SD', 'Tn': 'TN', 'Tx': 'TX', 'Ut': 'UT', 'Vt': 'VT', 'Va': 'VA', 'Wa': 'WA', 'Wv': 'WV', 'Wi': 'WI', 'Wy': 'WY',
      'Dc': 'DC',
      // Reverse title case
      'aL': 'AL', 'aK': 'AK', 'aZ': 'AZ', 'aR': 'AR', 'cA': 'CA', 'cO': 'CO', 'cT': 'CT', 'dE': 'DE', 'fL': 'FL', 'gA': 'GA',
      'hI': 'HI', 'iD': 'ID', 'iL': 'IL', 'iN': 'IN', 'iA': 'IA', 'kS': 'KS', 'kY': 'KY', 'lA': 'LA', 'mE': 'ME', 'mD': 'MD',
      'mA': 'MA', 'mI': 'MI', 'mN': 'MN', 'mS': 'MS', 'mO': 'MO', 'mT': 'MT', 'nE': 'NE', 'nV': 'NV', 'nH': 'NH', 'nJ': 'NJ',
      'nM': 'NM', 'nY': 'NY', 'nC': 'NC', 'nD': 'ND', 'oH': 'OH', 'oK': 'OK', 'oR': 'OR', 'pA': 'PA', 'rI': 'RI', 'sC': 'SC',
      'sD': 'SD', 'tN': 'TN', 'tX': 'TX', 'uT': 'UT', 'vT': 'VT', 'vA': 'VA', 'wA': 'WA', 'wV': 'WV', 'wI': 'WI', 'wY': 'WY',
      'dC': 'DC',
      // Lowercase
      'al': 'AL', 'ak': 'AK', 'az': 'AZ', 'ar': 'AR', 'ca': 'CA', 'co': 'CO', 'ct': 'CT', 'de': 'DE', 'fl': 'FL', 'ga': 'GA',
      'hi': 'HI', 'id': 'ID', 'il': 'IL', 'in': 'IN', 'ia': 'IA', 'ks': 'KS', 'ky': 'KY', 'la': 'LA', 'me': 'ME', 'md': 'MD',
      'ma': 'MA', 'mi': 'MI', 'mn': 'MN', 'ms': 'MS', 'mo': 'MO', 'mt': 'MT', 'ne': 'NE', 'nv': 'NV', 'nh': 'NH', 'nj': 'NJ',
      'nm': 'NM', 'ny': 'NY', 'nc': 'NC', 'nd': 'ND', 'oh': 'OH', 'ok': 'OK', 'or': 'OR', 'pa': 'PA', 'ri': 'RI', 'sc': 'SC',
      'sd': 'SD', 'tn': 'TN', 'tx': 'TX', 'ut': 'UT', 'vt': 'VT', 'va': 'VA', 'wa': 'WA', 'wv': 'WV', 'wi': 'WI', 'wy': 'WY',
      'dc': 'DC',
      
      // Full state names to abbreviations
      'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR', 'california': 'CA', 'colorado': 'CO',
      'connecticut': 'CT', 'delaware': 'DE', 'florida': 'FL', 'georgia': 'GA', 'hawaii': 'HI', 'idaho': 'ID',
      'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA', 'kansas': 'KS', 'kentucky': 'KY', 'louisiana': 'LA',
      'maine': 'ME', 'maryland': 'MD', 'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN', 'mississippi': 'MS',
      'missouri': 'MO', 'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ',
      'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', 'ohio': 'OH', 'oklahoma': 'OK',
      'oregon': 'OR', 'pennsylvania': 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD',
      'tennessee': 'TN', 'texas': 'TX', 'utah': 'UT', 'vermont': 'VT', 'virginia': 'VA', 'washington': 'WA',
      'west virginia': 'WV', 'wisconsin': 'WI', 'wyoming': 'WY', 'district of columbia': 'DC',
      // Proper capitalization
      'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA', 'Colorado': 'CO',
      'Connecticut': 'CT', 'Delaware': 'DE', 'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID',
      'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA', 'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA',
      'Maine': 'ME', 'Maryland': 'MD', 'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS',
      'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ',
      'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK',
      'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD',
      'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT', 'Virginia': 'VA', 'Washington': 'WA',
      'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY', 'District of Columbia': 'DC', 'District Of Columbia': 'DC',
      // Uppercase
      'ALABAMA': 'AL', 'ALASKA': 'AK', 'ARIZONA': 'AZ', 'ARKANSAS': 'AR', 'CALIFORNIA': 'CA', 'COLORADO': 'CO',
      'CONNECTICUT': 'CT', 'DELAWARE': 'DE', 'FLORIDA': 'FL', 'GEORGIA': 'GA', 'HAWAII': 'HI', 'IDAHO': 'ID',
      'ILLINOIS': 'IL', 'INDIANA': 'IN', 'IOWA': 'IA', 'KANSAS': 'KS', 'KENTUCKY': 'KY', 'LOUISIANA': 'LA',
      'MAINE': 'ME', 'MARYLAND': 'MD', 'MASSACHUSETTS': 'MA', 'MICHIGAN': 'MI', 'MINNESOTA': 'MN', 'MISSISSIPPI': 'MS',
      'MISSOURI': 'MO', 'MONTANA': 'MT', 'NEBRASKA': 'NE', 'NEVADA': 'NV', 'NEW HAMPSHIRE': 'NH', 'NEW JERSEY': 'NJ',
      'NEW MEXICO': 'NM', 'NEW YORK': 'NY', 'NORTH CAROLINA': 'NC', 'NORTH DAKOTA': 'ND', 'OHIO': 'OH', 'OKLAHOMA': 'OK',
      'OREGON': 'OR', 'PENNSYLVANIA': 'PA', 'RHODE ISLAND': 'RI', 'SOUTH CAROLINA': 'SC', 'SOUTH DAKOTA': 'SD',
      'TENNESSEE': 'TN', 'TEXAS': 'TX', 'UTAH': 'UT', 'VERMONT': 'VT', 'VIRGINIA': 'VA', 'WASHINGTON': 'WA',
      'WEST VIRGINIA': 'WV', 'WISCONSIN': 'WI', 'WYOMING': 'WY', 'DISTRICT OF COLUMBIA': 'DC'
    };

    const normalizedInput = stateInput.toLowerCase().trim();
    return stateMap[normalizedInput] || stateMap[stateInput.toUpperCase()] || null;
  }
}