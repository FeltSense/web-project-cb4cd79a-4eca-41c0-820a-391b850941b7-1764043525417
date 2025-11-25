"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      quote: "Atelier Luxe transformed my wardrobe into a curated collection of timeless pieces. Every garment feels like it was made just for me. The attention to detail and luxurious fabrics are unmatched.",
      name: "Isabella Marchetti",
      role: "Fashion Editor, Vogue Italia",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5
    },
    {
      id: 2,
      quote: "The craftsmanship is extraordinary. Each piece tells a story of elegance and sophistication. Atelier Luxe has become my go-to for haute couture that makes a statement.",
      name: "Sophie Laurent",
      role: "Creative Director & Style Icon",
      avatar: "https://i.pravatar.cc/150?img=9",
      rating: 5
    },
    {
      id: 3,
      quote: "I've never experienced such personalized service in fashion. From the initial consultation to the final fitting, every moment felt special. True luxury redefined.",
      name: "Victoria Chen",
      role: "Entrepreneur & Philanthropist",
      avatar: "https://i.pravatar.cc/150?img=24",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4 font-light">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Voices of Elegance
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Discover what our discerning clientele says about their Atelier Luxe experience
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 z-10 bg-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all text-gray-900 border border-gray-100"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 z-10 bg-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all text-gray-900 border border-gray-100"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel - Vertical Flow Layout */}
          <div className="relative bg-white rounded-2xl shadow-xl p-10 md:p-16 border border-gray-100">
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="w-20 h-20 text-gray-900" />
            </div>
            
            <div className="min-h-[480px] flex flex-col justify-center items-center relative z-10">
              {/* Large Avatar at Top */}
              <div className="mb-8">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <Image 
                    src={testimonials[activeIndex].avatar} 
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Client Info */}
              <div className="text-center mb-6">
                <h3 className="font-bold text-gray-900 text-2xl mb-2">
                  {testimonials[activeIndex].name}
                </h3>
                <p className="text-gray-600 text-sm uppercase tracking-widest font-light">
                  {testimonials[activeIndex].role}
                </p>
              </div>

              {/* Large Stars */}
              <div className="flex gap-2 justify-center mb-8">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-gray-700 font-light italic text-center leading-relaxed max-w-3xl">
                "{testimonials[activeIndex].quote}"
              </blockquote>
            </div>
          </div>

          {/* Elegant Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all rounded-full ${
                  index === activeIndex 
                    ? 'bg-gray-900 w-12 h-3' 
                    : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Additional Social Proof */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">500+</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider font-light">Exclusive Clients</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">15+</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider font-light">Years of Excellence</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">98%</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider font-light">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">50+</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider font-light">Fashion Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;