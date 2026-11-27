import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Heart, Award } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/mockData';

export const HeritageStory = () => {
  return (
    <section className="py-24 bg-ivory-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Storytelling Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary Heritage Image */}
              <div className="rounded-3xl overflow-hidden shadow-soft-xl border-4 border-white bg-charcoal-900 aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                  alt="Slow-cooked brass handi over charcoal"
                  className="w-full h-full object-cover filter brightness-90"
                />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="hidden sm:block absolute -bottom-10 -right-6 w-3/5 rounded-2xl overflow-hidden shadow-soft-xl border-4 border-white bg-charcoal-900 aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80"
                  alt="Stone ground Indian royal spices"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Master Chef Quote Badge */}
              <div className="absolute -top-6 -left-4 sm:-left-8 bg-charcoal-900 text-ivory-100 p-5 rounded-2xl shadow-soft-xl border border-charcoal-700 max-w-xs">
                <p className="font-serif italic text-xs leading-relaxed text-ivory-200">
                  "We do not rush fire. The spice must whisper to the meat before it yields its soul."
                </p>
                <div className="mt-2 pt-2 border-t border-charcoal-800 text-[10px] text-saffron-400 font-semibold tracking-wider uppercase">
                  — Ustad Farooq Qureshi, Head Bawarchi
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Culinary Lineage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 leading-[1.15]">
              The Timeless Ritual of <br />
              <span className="italic font-normal text-terracotta-600">Dum Pukht</span> & Slow Devotion.
            </h2>

            <p className="text-charcoal-600 text-sm sm:text-base leading-relaxed">
              At <strong className="text-charcoal-900 font-serif">Khao Piyo Maje Karo</strong>, dining is not treated as a rushed convenience, but as an ancient meditative ceremony. Our lineage traces back through generations of royal royal khansamas who mastered the subtle balance of heat, clay, and fragrance.
            </p>

            <p className="text-charcoal-600 text-sm sm:text-base leading-relaxed">
              Every handi is sealed with kneaded dough to trap volatile aromatic oils. Over low charcoal embers, the ingredients gently breathe and braise in their own juices, producing rich velvet gravies without artificial thickeners or industrial shortcuts.
            </p>

            {/* Feature pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-ivory-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-terracotta-50 text-terracotta-600 shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">Zero Shortcuts</h4>
                  <p className="text-xs text-charcoal-500 mt-0.5">36-hour lentil simmer, 12-hour meat marinades.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-saffron-50 text-saffron-600 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">Bilona A2 Desi Ghee</h4>
                  <p className="text-xs text-charcoal-500 mt-0.5">Grass-fed Vedic churned butter for pure aroma.</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
