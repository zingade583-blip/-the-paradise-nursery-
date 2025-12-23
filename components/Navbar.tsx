
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Leaf } from 'lucide-react';

interface NavbarProps {
  totalQuantity: number;
}

const Navbar: React.FC<NavbarProps> = ({ totalQuantity }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <Leaf className="h-6 w-6 text-emerald-600 group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-bold text-emerald-900 tracking-tight">Paradise Nursery</span>
          </Link>

          <div className="hidden sm:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-emerald-600 font-semibold' : 'text-stone-600'} hover:text-emerald-500 transition-colors`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`${isActive('/products') ? 'text-emerald-600 font-semibold' : 'text-stone-600'} hover:text-emerald-500 transition-colors`}
            >
              Shop
            </Link>
          </div>

          <Link to="/cart" className="relative p-2 text-stone-700 hover:text-emerald-600 transition-colors group">
            <ShoppingCart className="h-6 w-6" />
            {totalQuantity > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-emerald-600 rounded-full group-hover:scale-110 transition-transform">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
