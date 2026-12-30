import React from 'react';
import { BookmarkCheck, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import DishCard from '../components/features/DishCard';
import { useNavigate } from 'react-router-dom';

const SavedDishesPage: React.FC = () => {
  const { savedDishes } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <BookmarkCheck size={28} className="text-amber-600 mr-2" />
          Your Saved Dishes
        </h1>
        
        {savedDishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl py-12 px-6 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookmarkCheck size={32} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No saved dishes yet</h2>
            <p className="text-gray-600 mb-6">
              Start exploring restaurants and save your favorite dishes to view them here.
            </p>
            <button 
              className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors flex items-center mx-auto"
              onClick={() => navigate('/')}
            >
              <Search size={18} className="mr-1.5" />
              Explore Restaurants
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedDishesPage;