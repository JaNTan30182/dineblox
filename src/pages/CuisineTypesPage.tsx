import React from 'react';
import { BookmarkCheck, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import DishCard from '../components/features/DishCard';
import { useNavigate } from 'react-router-dom';

const CuisineTypesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          Cuisine Types
        </h1>
        
        <div className="bg-gray-50 rounded-xl py-12 px-6 text-left">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">American</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Fusion of immigrant traditions + regional styles.</li>
              <li><strong>Staples</strong>: Beef, corn, potatoes, bread, barbecue sauces.</li>
              <li><strong>Famous Dishes</strong>: Burgers, hot dogs, fried chicken, barbecue ribs, apple pie, clam chowder.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Mexican</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Bold, earthy flavors with native ingredients.</li>
              <li><strong>Staples</strong>: Corn, beans, chili peppers, tomatoes, avocado, chocolate.</li>
              <li><strong>Famous Dishes</strong>: Tacos, tamales, enchiladas, mole, guacamole.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Jamaican</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Bold spices, Caribbean-African fusion.</li>
              <li><strong>Staples</strong>: Jerk seasoning, plantains, rice, beans, tropical fruits.</li>
              <li><strong>Famous Dishes</strong>: Jerk chicken, ackee and saltfish, curry goat, patties.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Colombian</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Regional variety, corn- and potato-based foods.</li>
              <li><strong>Staples</strong>: Corn, potatoes, rice, beans, plantains, beef.</li>
              <li><strong>Famous Dishes</strong>: Arepas, bandeja paisa, ajiaco soup, empanadas.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Spanish</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Regional diversity, communal meals (tapas).</li>
              <li><strong>Staples</strong>: Olive oil, garlic, paprika, rice, seafood, cured meats.</li>
              <li><strong>Famous Dishes</strong>: Paella, tapas, gazpacho, tortilla española, churros.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">French</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Technique, sauces, regional specialties.</li>
              <li><strong>Staples</strong>: Bread, cheese, butter, wine, herbs, cream.</li>
              <li><strong>Famous Dishes</strong>: Coq au vin, ratatouille, escargot, baguette, croissants, crème brûlée.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Italian</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Fresh, simple ingredients with regional diversity.</li>
              <li><strong>Staples</strong>: Pasta, olive oil, tomatoes, garlic, cheese, herbs (basil, oregano).</li>
              <li><strong>Famous Dishes</strong>: Pizza, spaghetti carbonara, lasagna, risotto, tiramisu.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Swedish</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Simple, hearty, seasonal preservation.</li>
              <li><strong>Staples</strong>: Fish (especially herring, salmon), potatoes, dairy, rye bread.</li>
              <li><strong>Famous Dishes</strong>: Meatballs with lingonberry sauce, gravlax, smörgåsbord, cinnamon buns.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Mediterranean</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Healthy, fresh, olive-oil based.</li>
              <li><strong>Staples</strong>: Olive oil, grains, seafood, legumes, vegetables, yogurt.</li>
              <li><strong>Famous Dishes</strong>: Greek moussaka, gyros, falafel, hummus, tabbouleh.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Chinese</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Strong flavors, variety across regions.</li>
              <li><strong>Staples</strong>: Rice, noodles, soy sauce, ginger, garlic, chili, tofu.</li>
              <li><strong>Famous Dishes</strong>: Regional highlights include spicy, numbing food (mapo tofu, hotpot) on the Sichuan side; dim sum and roasted meats on the Cantonese side; and dumplings and wheat noodles in northern Chinese cuisine.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Japanese</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Seasonality, balance, presentation.</li>
              <li><strong>Staples</strong>: Rice, noodles (ramen, soba, udon), soy sauce, miso, seafood, seaweed.</li>
              <li><strong>Famous Dishes</strong>: Sushi, sashimi, ramen, tempura, miso soup, bento.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Korean</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Fermentation, communal eating, spicy and savory flavors.</li>
              <li><strong>Staples</strong>: Rice, kimchi, gochujang (chili paste), soy sauce, garlic, sesame oil.</li>
              <li><strong>Famous Dishes</strong>: Bibimbap, bulgogi, Korean BBQ, tteokbokki, kimchi stew.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Thai</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Harmony of sweet, sour, salty, spicy.</li>
              <li><strong>Staples</strong>: Rice (especially jasmine), coconut milk, fish sauce, chili, lemongrass.</li>
              <li><strong>Famous Dishes</strong>: Pad Thai, green curry, tom yum soup, mango sticky rice.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Taiwanese</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Blend of Chinese, Japanese, and indigenous flavors.</li>
              <li><strong>Staples</strong>: Rice, noodles, pork, soy sauce, seafood, tea.</li>
              <li><strong>Famous Dishes</strong>: Beef noodle soup, bubble tea, gua bao, oyster omelet.</li>
            </ul>
          </p>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Indian</h2>
          <p className="text-gray-600 mb-6">
            <ul>
              <li><strong>Focus</strong>: Complex spices, regional diversity (North vs. South).</li>
              <li><strong>Staples</strong>: Rice, lentils, chickpeas, ghee, spices (turmeric, cumin, cardamom).</li>
              <li><strong>Famous Dishes</strong>: Curry, biryani, dosa, samosa, butter chicken, naan.</li>
            </ul>
          </p>
          <p className="text-gray-600 mb-6">
            There are so many more cuisines in the world, but Dineblox highlights the above 15.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CuisineTypesPage;