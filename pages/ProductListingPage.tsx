
import React from 'react';
import { PLANTS, CATEGORIES } from '../constants';
import { Plant, CartItem } from '../types';
import PlantCard from '../components/PlantCard';

interface ProductListingPageProps {
  addToCart: (plant: Plant) => void;
  cart: CartItem[];
}

const ProductListingPage: React.FC<ProductListingPageProps> = ({ addToCart, cart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-emerald-950 mb-4">Our Plant Collections</h2>
        <p className="text-stone-500 max-w-2xl mx-auto">
          Hand-picked selections of nature's finest. Find the perfect green companion for your space.
        </p>
      </header>

      {CATEGORIES.map(category => (
        <section key={category} className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl font-bold text-stone-800 whitespace-nowrap">{category}</h3>
            <div className="h-px w-full bg-stone-200"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PLANTS.filter(p => p.category === category).map(plant => (
              <PlantCard 
                key={plant.id} 
                plant={plant} 
                onAddToCart={addToCart}
                isInCart={cart.some(item => item.id === plant.id)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductListingPage;
