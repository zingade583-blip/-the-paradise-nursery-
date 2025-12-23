
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { Minus, Plus, Trash2, ArrowLeft, CreditCard } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  updateQuantity: (id: number, delta: number) => void;
  removeFromCart: (id: number) => void;
  totalAmount: number;
}

const CartPage: React.FC<CartPageProps> = ({ cart, updateQuantity, removeFromCart, totalAmount }) => {
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="mb-6 inline-block p-4 rounded-full bg-stone-100 text-stone-400">
          <CreditCard className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold text-stone-900 mb-4">Your cart is empty</h2>
        <p className="text-stone-500 mb-8 max-w-md mx-auto">
          Look like you haven't added any green friends to your nursery yet.
        </p>
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-2 mb-10">
        <h2 className="text-4xl font-bold text-emerald-950">Your Shopping Cart</h2>
        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-bold rounded-full">
          {cart.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-6 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow text-center sm:text-left">
                <div className="mb-1">
                  <h4 className="text-lg font-bold text-stone-900">{item.name}</h4>
                  <p className="text-sm text-stone-400">{item.category}</p>
                </div>
                <p className="text-emerald-700 font-bold mb-4 sm:mb-0">${item.price}</p>
              </div>

              <div className="flex items-center gap-4 bg-stone-50 p-2 rounded-xl border border-stone-100">
                <button 
                  onClick={() => updateQuantity(item.id, -1)}
                  className="p-1 hover:bg-white rounded-lg text-stone-600 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-stone-900">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, 1)}
                  className="p-1 hover:bg-white rounded-lg text-stone-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right flex flex-col items-center sm:items-end gap-2">
                <p className="font-bold text-lg text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-stone-300 hover:text-red-500 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          <div className="pt-6">
            <Link 
              to="/products" 
              className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="h-px bg-stone-100"></div>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-stone-900">Total</span>
                <span className="text-2xl font-black text-emerald-700">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => alert('Checkout functionality coming soon! Thank you for choosing Paradise Nursery.')}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Proceed to Checkout
            </button>
            
            <p className="mt-4 text-center text-xs text-stone-400">
              Secure payments handled by Paradise Gateway.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
