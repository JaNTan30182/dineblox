import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import RestaurantPage from './pages/RestaurantPage';
import DishDetailsPage from './pages/DishDetailsPage';
import SavedDishesPage from './pages/SavedDishesPage';
import ContactUsPage from './pages/ContactUsPage';
import CuisineTypesPage from './pages/CuisineTypesPage';
import FAQPage from './pages/FAQPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import SecretPage from './pages/SecretPage';
import SecretPageLLM from './pages/SecretPageLLM';
import SecretPageLLMTwo from './pages/SecretPageLLMTwo';
import AuthPage from './pages/AuthPage';
import { AppProvider } from './context/AppContext';
import { supabase } from './lib/supabase';
import { useUserStore } from './stores/userStore';
import InstallPrompt from './components/mobile/InstallPrompt';
import TabBar from './components/mobile/TabBar';

function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const loadSavedDishes = useUserStore(state => state.loadSavedDishes);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        loadSavedDishes();
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        loadSavedDishes();
      }
    });

    return () => subscription.unsubscribe();
  }, [loadSavedDishes]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  if (!session) {
    return <AuthPage />;
  }

  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-stone-50 pb-16 md:pb-0">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/secret" element={<SecretPage />} />
            <Route path="/secretllm" element={<SecretPageLLM />} />
            <Route path="/secretllmtwo" element={<SecretPageLLMTwo />} />
            <Route path="/restaurant/:id" element={<RestaurantPage />} />
            <Route path="/dish/:id" element={<DishDetailsPage />} />
            <Route path="/saved" element={<SavedDishesPage />} />
            <Route path="/contactus" element={<ContactUsPage />} />
            <Route path="/cuisines" element={<CuisineTypesPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
            <Route path="/termsofservice" element={<TermsPage />} />
            <Route path="*" element={<Navigate to="/\" replace />} />
          </Routes>
        </main>
        <Footer />
        <TabBar />
        <InstallPrompt />
      </div>
    </AppProvider>
  );
}

export default App;