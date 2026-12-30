import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { Dish, UserPreferences } from '../types';

interface UserState {
  savedDishes: Dish[];
  preferences: UserPreferences | null;
  loadSavedDishes: () => Promise<void>;
  loadPreferences: () => Promise<void>;
  saveDish: (dish: Dish) => Promise<void>;
  removeSavedDish: (dishId: string) => Promise<void>;
  submitAIFeedback: (dishId: string, isHelpful: boolean) => Promise<void>;
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  savedDishes: [],
  preferences: null,
  
  loadSavedDishes: async () => {
    try {
      const { data: preferences, error } = await supabase
        .from('user_dish_preferences')
        .select('dish_id')
        .eq('is_saved', true);

      if (error) throw error;

      const savedDishes = preferences.map(pref => {
        const dish = window.mockDishes.find(d => d.id === pref.dish_id);
        return dish;
      }).filter(Boolean);

      set({ savedDishes });
    } catch (error) {
      console.error('Error loading saved dishes:', error);
    }
  },

  loadPreferences: async () => {
    try {
      const { data: preferences, error } = await supabase
        .from('user_preferences')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      set({ preferences: preferences || null });
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  },

  saveDish: async (dish: Dish) => {
    try {
      const { data: existingPref } = await supabase
        .from('user_dish_preferences')
        .select()
        .eq('dish_id', dish.id)
        .single();

      if (existingPref) {
        await supabase
          .from('user_dish_preferences')
          .update({ is_saved: !existingPref.is_saved })
          .eq('dish_id', dish.id);

        if (existingPref.is_saved) {
          set(state => ({
            savedDishes: state.savedDishes.filter(d => d.id !== dish.id)
          }));
        } else {
          set(state => ({
            savedDishes: [...state.savedDishes, dish]
          }));
        }
      } else {
        await supabase
          .from('user_dish_preferences')
          .insert({ dish_id: dish.id, is_saved: true });

        set(state => ({
          savedDishes: [...state.savedDishes, dish]
        }));
      }
    } catch (error) {
      console.error('Error saving dish:', error);
    }
  },

  removeSavedDish: async (dishId: string) => {
    try {
      await supabase
        .from('user_dish_preferences')
        .update({ is_saved: false })
        .eq('dish_id', dishId);

      set(state => ({
        savedDishes: state.savedDishes.filter(dish => dish.id !== dishId)
      }));
    } catch (error) {
      console.error('Error removing saved dish:', error);
    }
  },

  submitAIFeedback: async (dishId: string, isHelpful: boolean) => {
    try {
      const { data: existingFeedback } = await supabase
        .from('ai_recommendation_feedback')
        .select()
        .eq('dish_id', dishId)
        .single();

      if (existingFeedback) {
        await supabase
          .from('ai_recommendation_feedback')
          .update({ is_helpful: isHelpful })
          .eq('dish_id', dishId);
      } else {
        await supabase
          .from('ai_recommendation_feedback')
          .insert({ dish_id: dishId, is_helpful: isHelpful });
      }
    } catch (error) {
      console.error('Error submitting AI feedback:', error);
    }
  },

  updatePreferences: async (preferences: Partial<UserPreferences>) => {
    try {
      const { data: existing } = await supabase
        .from('user_preferences')
        .select()
        .single();

      if (existing) {
        await supabase
          .from('user_preferences')
          .update({ ...preferences, updated_at: new Date() })
          .eq('user_id', (await supabase.auth.getUser()).data.user?.id);
      } else {
        await supabase
          .from('user_preferences')
          .insert(preferences);
      }

      set(state => ({
        preferences: { ...state.preferences, ...preferences } as UserPreferences
      }));
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  }
}));