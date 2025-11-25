import React from 'react';
import Image from 'next/image';
import { Sparkles, Search, Heart, Ruler } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Curated Fashion Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover exclusive collections and personalized styling services designed for the modern connoisseur
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Featured Card 1 - Seasonal Collection (Large with Image) */}
          <div className="lg:col-span-2 lg:row-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
            <div className="relative h-80 overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" 
                alt="Seasonal Fashion Collection"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-6 left-6 bg-gold-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                New Season
              </div>
            </div>
            <div className="p-8">
              <div className="w-14 h-14 bg-gold-50 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-gold-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Seasonal Collections
              </h3>
              <p className="text-gray-600 mb-4">
                Explore our carefully curated seasonal showcases featuring the latest trends from renowned designers. Each collection tells a story of elegance and contemporary sophistication.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Exclusive runway pieces
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Limited edition collections
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Hero lookbook gallery
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2 - Advanced Filtering */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="w-14 h-14 bg-gold-50 rounded-xl flex items-center justify-center mb-4">
              <Search className="w-7 h-7 text-gold-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Advanced Product Filtering
            </h3>
            <p className="text-gray-600 mb-4">
              Navigate through our extensive catalog with intelligent filtering across women's wear, accessories, shoes, and bags. Find your perfect piece effortlessly.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Women's Wear</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Accessories</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Footwear</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Bags</span>
            </div>
          </div>

          {/* Card 3 - Designer Collections (With Image) */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
            <div className="relative h-56 overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" 
                alt="Designer Collections"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="w-12 h-12 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center mb-3">
                  <Heart className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Featured Designer Collections
                </h3>
                <p className="text-gray-100">
                  Discover exclusive pieces from world-renowned fashion houses and emerging designers
                </p>
              </div>
            </div>
          </div>

          {/* Card 4 - Styling & Size Guide */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="w-14 h-14 bg-gold-50 rounded-xl flex items-center justify-center mb-4">
              <Ruler className="w-7 h-7 text-gold-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Personalized Styling Services
            </h3>
            <p className="text-gray-600 mb-4">
              Receive expert styling tips, comprehensive size guides, and personalized recommendations tailored to your unique style profile and body type.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                AI-powered style recommendations
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                Detailed size & fit guides
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                Personal stylist consultations
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;