import React from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import { Review } from '../../types';

interface ReviewListProps {
  reviews: Review[];
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  const getSourceColor = (source: string) => {
    switch (source) {
      case 'Yelp':
        return 'text-red-600';
      case 'Google':
        return 'text-blue-600';
      case 'TripAdvisor':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Customer Reviews</h2>
      
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 transition-all hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-center mb-1">
                    <span className="font-semibold text-gray-800 mr-2">{review.author}</span>
                    <span className={`text-sm font-medium ${getSourceColor(review.source)}`}>
                      via {review.source}
                    </span>
                  </div>
                  
                  <div className="flex items-center">
                    {Array(5).fill(0).map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'} 
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <ThumbsUp size={14} className="mr-1" />
                  <span>{review.helpful}</span>
                </div>
              </div>
              
              <p className="text-gray-700">{review.content}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No reviews available for this dish yet.</p>
        </div>
      )}
    </div>
  );
};

export default ReviewList;