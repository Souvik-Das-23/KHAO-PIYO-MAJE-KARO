import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, ArrowRight, Award, Flame, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/mockData';

export const HeroSection = ({ onOpenReservation }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-ivory-100 overflow-hidden pt-6 pb-16 lg:py-24">
      {/* Subtle background decorative motifs */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-saffron-200/40 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-terracotta-200/40 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column: Editorial Headline & Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 sm:space-y-8 text-left"
          >
            {/* Heritage Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta-50 border border-terracotta-200/80 text-terracotta-700 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
              <span>Awadhi Royal Dastarkhwan • Est. 2026</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-charcoal-900 leading-[1.1]">
              Where Ancient Secrets <br />
              <span className="italic font-normal text-terracotta-600">Simmer Over</span> <br />
              Royal Embers.
            </h1>

            {/* Subheading */}
            <p className="text-charcoal-600 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Step into an era of slow culinary devotion. Saffron-infused Biryanis 
              dum-cooked in clay handis, melt-in-mouth Galouti kebabs, and velvety Dal Makhani 
              simmered for 36 hours in fragrant brass cauldrons.
            </p>

            {/* Call to action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-sm font-semibold tracking-wider uppercase transition-all shadow-terracotta hover:shadow-soft-xl transform hover:-translate-y-0.5"
              >
                <span>Explore Royal Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/reservation"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-ivory-200 border border-charcoal-300/80 text-charcoal-800 text-sm font-semibold tracking-wider uppercase transition-all shadow-soft-sm hover:shadow-soft-md"
              >
                <Calendar className="w-4 h-4 text-terracotta-500" />
                <span>Reserve a Table</span>
              </Link>
            </div>

            {/* Gastronomic Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 sm:pt-8 border-t border-ivory-300/80 max-w-lg">
              <div>
                <span className="block font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">32+</span>
                <span className="text-xs text-charcoal-500 font-medium">Handmade Secret Masalas</span>
              </div>
              <div>
                <span className="block font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">36 Hrs</span>
                <span className="text-xs text-charcoal-500 font-medium">Slow Dal Simmer</span>
              </div>
              <div>
                <span className="block font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">4.9 ★</span>
                <span className="text-xs text-charcoal-500 font-medium">Culinary Excellence</span>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column: Curated Food Photography Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Circular / Arch Image Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-soft-xl border-4 border-white bg-charcoal-900 aspect-[4/5] group">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85" 
                  alt="Royal Galouti Kebab and Dum Biryani" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-black/20" />

                {/* Overlaid highlight caption */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-charcoal-900/90 backdrop-blur-md border border-charcoal-700 text-ivory-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-saffron-400 font-semibold block">Chef's Signature Offering</span>
                      <h3 className="font-serif font-bold text-base text-ivory-50">Galouti Kebab E-Khas</h3>
                      <p className="text-xs text-charcoal-400 mt-0.5">Infused with 32 botanicals, served on sheermaal blini</p>
                    </div>
                    <span className="font-serif font-bold text-lg text-saffron-300">₹640</span>
                  </div>
                </div>
              </div>

              {/* Floating Award Pill Badge */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 sm:-left-6 bg-white border border-ivory-300 rounded-2xl shadow-soft-xl p-3 sm:p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-saffron-100 flex items-center justify-center text-saffron-600">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-charcoal-900">Nawabi Heritage Winner</span>
                  <span className="text-[10px] text-charcoal-500">Finest Culinary Authenticity</span>
                </div>
              </motion.div>

              {/* Floating Dum Pot Badge */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -right-4 sm:-right-6 bg-charcoal-900 border border-charcoal-700 rounded-2xl shadow-soft-xl p-3 sm:p-4 flex items-center gap-3 text-ivory-100"
              >
                <div className="w-10 h-10 rounded-full bg-terracotta-500/20 flex items-center justify-center text-terracotta-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-ivory-100">Live Sigri Charcoal</span>
                  <span className="text-[10px] text-charcoal-400">Sealed in Earth Clay Pot</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
