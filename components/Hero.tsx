import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-white pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content - Left (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <span className="inline-block py-1 px-3 border border-neutral-200 rounded-full text-xs font-medium tracking-widest uppercase mb-6 text-neutral-500">
              Spring 2024 Collection
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-neutral-900 leading-[0.9] mb-8 tracking-tight">
              Timeless Elegance
            </h1>
            <p className="text-lg text-neutral-500 mb-10 max-w-md leading-relaxed font-light">
              Discover curated haute couture pieces that define sophistication and elevate your personal style to new heights.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                href="#shop" 
                className="group inline-flex items-center justify-center gap-2 bg-yellow-600 text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-yellow-700 transition-all duration-300"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="#lookbook" 
                className="inline-flex items-center justify-center gap-2 border-b border-neutral-300 pb-1 text-neutral-900 hover:border-neutral-900 transition-colors"
              >
                View Lookbook
              </Link>
            </div>
          </div>

          {/* Image - Right (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <div className="aspect-[3/4] md:aspect-[4/3] lg:aspect-[3/4] relative overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200" 
                alt="Atelier Luxe Fashion Collection" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-6 max-w-xs border border-white/20 shadow-sm hidden md:block">
                <p className="font-serif text-xl mb-1">&ldquo;Elegance is the only beauty that never fades.&rdquo;</p>
                <p className="text-xs uppercase tracking-wider text-neutral-500">&mdash; Audrey Hepburn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
