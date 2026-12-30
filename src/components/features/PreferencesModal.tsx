import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import type { UserPreferences } from '../../types';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PreferencesModal: React.FC<PreferencesModalProps> = ({ isOpen, onClose }) => {
  const { preferences, updatePreferences } = useUserStore();
  const [form, setForm] = useState({
    preferred_price_range: preferences?.preferred_price_range || 4,
    spice_preference: preferences?.spice_preference || 5,
    preferred_cuisines: preferences?.preferred_cuisines || [],
    dietary_restrictions: preferences?.dietary_restrictions || [],
  });

  const cuisineOptions = [
    'American', 'Mexican', 'Jamaican', 'Colombian', 'Spanish',
    'French', 'Italian', 'Swedish', 'Mediterranean', 'Chinese',
    'Japanese', 'Korean', 'Thai', 'Taiwanese', 'Indian',
    'Mixed Cuisines/Other'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free',
    'Nut-Free', 'Halal', 'Kosher'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePreferences(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-gray-800">Food Preferences</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Price Ranges
            </label>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((level) => (
                <button
                  key={level}
                  type="button"
                  className={`flex-1 py-2 px-4 rounded-md border ${
                    form.preferred_price_range === level
                      ? 'border-amber-500 bg-amber-50 text-amber-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onClick={() => setForm(f => ({ ...f, preferred_price_range: level }))}
                >
                  {'$'.repeat(level)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Spice Preference
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={form.spice_preference}
              onChange={(e) => setForm(f => ({ ...f, spice_preference: parseInt(e.target.value) }))}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>Mild</span>
              <span>Medium</span>
              <span>Hot</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Cuisines
            </label>
            <div className="grid grid-cols-3 gap-2">
              {cuisineOptions.map((cuisine) => (
                <label
                  key={cuisine}
                  className={`flex items-center p-3 rounded-md border cursor-pointer ${
                    form.preferred_cuisines.includes(cuisine)
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={form.preferred_cuisines.includes(cuisine)}
                    onChange={(e) => {
                      const newCuisines = e.target.checked
                        ? [...form.preferred_cuisines, cuisine]
                        : form.preferred_cuisines.filter(c => c !== cuisine);
                      setForm(f => ({ ...f, preferred_cuisines: newCuisines }));
                    }}
                  />
                  <span className="text-sm">{cuisine}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dietary Restrictions
            </label>
            <div className="grid grid-cols-3 gap-2">
              {dietaryOptions.map((restriction) => (
                <label
                  key={restriction}
                  className={`flex items-center p-3 rounded-md border cursor-pointer ${
                    form.dietary_restrictions.includes(restriction)
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={form.dietary_restrictions.includes(restriction)}
                    onChange={(e) => {
                      const newRestrictions = e.target.checked
                        ? [...form.dietary_restrictions, restriction]
                        : form.dietary_restrictions.filter(r => r !== restriction);
                      setForm(f => ({ ...f, dietary_restrictions: newRestrictions }));
                    }}
                  />
                  <span className="text-sm">{restriction}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PreferencesModal;