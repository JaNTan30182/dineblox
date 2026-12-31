import React from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQItem: React.FC<{ item: FAQItem; isOpen: boolean; onToggle: () => void }> = ({ 
  item, 
  isOpen, 
  onToggle 
}) => (
  <div className="border border-gray-200 rounded-lg mb-4">
    <button
      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
      onClick={onToggle}
    >
      <span className="font-medium text-gray-800">{item.question}</span>
      {isOpen ? (
        <ChevronUp className="w-5 h-5 text-gray-500" />
      ) : (
        <ChevronDown className="w-5 h-5 text-gray-500" />
      )}
    </button>
    {isOpen && (
      <div className="px-6 pb-4">
        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
      </div>
    )}
  </div>
);

const FAQPage: React.FC = () => {
  const navigate = useNavigate();
  const [openItems, setOpenItems] = React.useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData: FAQItem[] = [
    {
      question: "What is Dineblox?",
      answer: "Dineblox is your smart restaurant companion that uses AI-powered recommendations to help you find the perfect dish at any restaurant. We analyze real customer reviews, photos, and dish popularity to recommend the best items on each menu."
    },
    {
      question: "How does Dineblox work?",
      answer: "Dineblox uses advanced AI algorithms powered by Amazon Bedrock to analyze thousands of customer reviews, professional food photos, and dish ratings. Our system considers factors like taste, presentation, value, and customer satisfaction to identify the top dishes at each restaurant."
    },
    {
      question: "How do I search for restaurants?",
      answer: "Simply enter the restaurant name and location (city, state) in our search bar. You can also use your current location by clicking the location button. Our AWS-powered search will find the restaurant and load all available dish data."
    },
    {
      question: "What makes Dineblox recommendations different?",
      answer: "Unlike other platforms that just show ratings, Dineblox provides detailed AI explanations for why each dish is recommended. We analyze visual appeal, review sentiment, ingredient quality, and preparation methods to give you comprehensive insights."
    },
    {
      question: "Can I save my favorite dishes?",
      answer: "Yes! You can save dishes to your personal collection by clicking the heart icon on any dish card. All your saved dishes are accessible from the 'Saved' section in the navigation menu."
    },
    {
      question: "How do I set my food preferences?",
      answer: "Click on 'Preferences' in the menu to set your dietary restrictions, preferred cuisines, spice tolerance, and price range. This helps us provide more personalized recommendations tailored to your tastes."
    },
    {
      question: "What information do you show for each dish?",
      answer: "For each dish, we display professional photos, detailed descriptions, price, customer ratings, allergen information, and our AI-generated explanation of why it's recommended. You'll also see review scores and visual appeal ratings."
    },
    {
      question: "How accurate are your recommendations?",
      answer: "Our AI system analyzes hundreds of data points including customer reviews, professional food photography, and dining trends. We continuously improve our algorithms based on user feedback to ensure high accuracy in our recommendations."
    },
    {
      question: "Can I provide feedback on recommendations?",
      answer: "Absolutely! You can rate whether our AI recommendations were helpful using the thumbs up/down buttons on each recommendation card. This feedback helps us improve our algorithms for everyone."
    },
    {
      question: "Do you cover all types of restaurants?",
      answer: "We cover a wide variety of restaurants including fine dining, casual dining, fast food, and ethnic cuisines. Our database includes Italian, Japanese, American, Indian, Mexican, and many other cuisine types."
    },
    {
      question: "Is Dineblox free to use?",
      answer: "Yes, Dineblox is completely free to use. Simply create an account to access all features including saving dishes, setting preferences, and receiving personalized recommendations."
    },
    {
      question: "How do I create an account?",
      answer: "You can sign up using your email address or through Google/LinkedIn authentication. Creating an account allows you to save dishes, set preferences, and get personalized recommendations."
    },
    {
      question: "Can I use Dineblox on mobile?",
      answer: "Yes! Dineblox is fully responsive and works great on mobile devices in your browser."
    },
    {
      question: "What if a restaurant isn't in your database?",
      answer: "If you can't find a restaurant, try our search feature with the restaurant name and location, and press Enter to add it to your home page. Our AWS system can often find and add new restaurants to our database over time. Please note that at this time, Dineblox only supports restaurants within the United States."
    },
    {
      question: "How often is your data updated?",
      answer: "We continuously update our restaurant and dish data through various sources including review platforms, restaurant websites, and user contributions. Our AI models are also regularly retrained with new data."
    },
    {
      question: "Do you handle food allergies and dietary restrictions?",
      answer: "Yes, we display allergen information when available and allow you to set dietary restrictions in your preferences. However, always confirm with the restaurant about allergens and dietary accommodations."
    },
    {
      question: "If a restaurant in the database has no dishes found, what is displayed?",
      answer: "The most recent reviews from Google, TripAdvisor, and Yelp are displayed on the restaurant page."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about using Dineblox to find your perfect dish
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <button
              onClick={() => setOpenItems(faqData.map((_, index) => index))}
              className="mr-4 px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={() => setOpenItems([])}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
            >
              Collapse All
            </button>
          </div>
          
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openItems.includes(index)}
              onToggle={() => toggleItem(index)}
            />
          ))}
        </div>
        
        <div className="mt-16 bg-amber-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? We're here to help!
          </p>
          <button
            onClick={() => navigate('/contactus')}
            className="px-6 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;