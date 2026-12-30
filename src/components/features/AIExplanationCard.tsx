import React, { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronUp, ThumbsUp, ThumbsDown } from 'lucide-react';
import { AIExplanation } from '../../types';
import { useUserStore } from '../../stores/userStore';

interface AIExplanationCardProps {
  explanation: AIExplanation;
}

const AIExplanationCard: React.FC<AIExplanationCardProps> = ({ explanation }) => {
  const [feedback, setFeedback] = useState<'helpful' | 'unhelpful' | null>(null);
  const submitAIFeedback = useUserStore(state => state.submitAIFeedback);

  const handleFeedback = async (type: 'helpful' | 'unhelpful') => {
    setFeedback(type);
    await submitAIFeedback(explanation.dishId, type === 'helpful');
  };

  return (
    <div className="bg-burgundy-50 border border-burgundy-100 rounded-xl overflow-hidden transition-all duration-300">
      <div className="p-5">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 rounded-full bg-burgundy-600 flex items-center justify-center mr-3">
            <MessageSquare size={16} className="text-white" />
          </div>
          <h3 className="text-lg font-semibold text-burgundy-800">Why We Recommend This Dish</h3>
        </div>
        
        {/* Highlights Section */}
        <div className="mb-4">
          <h4 className="font-medium text-burgundy-700 mb-2">Highlights:</h4>
          <div className="grid grid-cols-2 gap-2">
            {explanation.highlights.map((highlight, index) => (
              <div 
                key={index} 
                className="bg-white px-3 py-2 rounded-lg text-sm text-gray-700 border border-burgundy-100"
              >
                {highlight}
              </div>
            ))}
          </div>
        </div>
        
        {/* Description Section */}
        <div className="relative">
          <p className={`text-gray-700 line-clamp-3`}>
            {explanation.text}
          </p>
        </div>
        
        {/* Feedback Section */}
        <div className="mt-4 pt-4 border-t border-burgundy-100">
          <p className="text-sm text-gray-600 mb-2">Was this recommendation helpful?</p>
          <div className="flex space-x-2">
            <button 
              className={`flex items-center px-3 py-1.5 rounded-full text-sm transition-colors ${
                feedback === 'helpful' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => handleFeedback('helpful')}
            >
              <ThumbsUp size={14} className="mr-1.5" />
              Yes
            </button>
            
            <button 
              className={`flex items-center px-3 py-1.5 rounded-full text-sm transition-colors ${
                feedback === 'unhelpful' 
                  ? 'bg-red-100 text-red-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => handleFeedback('unhelpful')}
            >
              <ThumbsDown size={14} className="mr-1.5" />
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIExplanationCard;