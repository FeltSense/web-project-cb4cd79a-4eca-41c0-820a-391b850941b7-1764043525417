'use client';

import React from 'react';
import { Check, Star, Crown, Shield, Sparkles, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const features = [
    { icon: Crown, text: 'Bespoke luxury fashion website design' },
    { icon: Sparkles, text: 'Premium animations & interactions' },
    { icon: Shield, text: 'Mobile-responsive & fast loading' },
    { icon: Star, text: 'SEO optimized for luxury market' },
    { icon: Check, text: 'Secure payment integration' },
    { icon: Check, text: 'Custom domain & hosting setup' }
  ];

  const handleCheckout = () => {
    window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00';
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
            <Star className="w-4 h-4" />
            EXCLUSIVE OFFER
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Luxury Fashion Website
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            One simple price. Everything you need to launch your atelier online.
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
            {/* Decorative Border Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
            
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Side - Price & Value */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10">
                  <div className="mb-6">
                    <Crown className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Atelier Luxe Package
                  </h3>
                  <p className="text-gray-300 mb-8">
                    Complete luxury website solution
                  </p>
                  
                  <div className="mb-8">
                    <div className="flex items-baseline justify-center gap-2 mb-2">
                      <span className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                        $29
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      One-time payment • No hidden fees
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 bg-yellow-500 bg-opacity-20 text-yellow-400 px-4 py-2 rounded-lg text-sm font-semibold border border-yellow-500 border-opacity-30">
                    <Sparkles className="w-4 h-4" />
                    Limited Time Offer
                  </div>
                </div>
              </div>

              {/* Right Side - Features & CTA */}
              <div className="p-12 flex flex-col justify-center">
                <h4 className="text-xl font-bold text-gray-900 mb-6">
                  What's Included:
                </h4>
                
                {/* Features List */}
                <div className="space-y-4 mb-8">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-gray-700 leading-relaxed">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-8 py-5 rounded-xl transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl group"
                >
                  <span className="text-lg">Get Your Website Now - $29</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="mt-6 text-center space-y-2">
                  <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    Secure payment via Stripe
                  </p>
                  <p className="text-xs text-gray-500">
                    Launch your luxury fashion brand in 48 hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Instant Access</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Professional Design</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Full Customization</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Mobile Optimized</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
