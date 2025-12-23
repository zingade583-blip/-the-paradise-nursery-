
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
      {/* Background with decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50 -z-10 rounded-l-[100px] hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between py-12 lg:py-24">
        <div className="lg:w-1/2 text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
            <Leaf className="w-4 h-4" />
            <span>Welcome to Paradise Nursery</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-emerald-950 mb-6 leading-tight">
            Where every leaf <br />
            <span className="text-emerald-600">tells a story</span>
          </h1>
          <p className="text-stone-600 text-lg lg:text-xl mb-10 max-w-xl">
            Paradise Nursery is more than just a shop. It's your personal gateway to a greener, healthier lifestyle. From air-purifying giants to aromatic wonders.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link 
              to="/products" 
              className="px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-lg hover:bg-emerald-700 transition-all flex items-center gap-2 group shadow-lg shadow-emerald-200"
            >
              Explore Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-stone-400 italic text-sm">Join over 10,000+ plant parents</p>
          </div>
        </div>

        <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800" 
              alt="Paradise Nursery Interior" 
              className="w-full h-auto"
            />
          </div>
          {/* Floating cards for visual flair */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-bounce shadow-emerald-100">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Air Quality</p>
              <p className="text-xs text-stone-500">+45% Improvement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
