import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Award, 
  Flame, 
  Clock, 
  ShieldCheck, 
  Users, 
  UtensilsCrossed, 
  Heart,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage = () => {
  return (
    <main className="bg-ivory-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-bold uppercase tracking-widest border border-terracotta-200">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>200-Year Royal Culinary Lineage</span>
          </div>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal-900 tracking-tight">
            The Philosophy of Dum Pukht & Regal Banquets
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Born in the majestic kitchens of the Nawabs of Awadh, <strong>KHAO PIYO MAJE KARO</strong> revives the lost art of slow charcoal cooking, hand-ground secret spice potlis, and Vedic Gir cow bilona ghee.
          </p>
        </div>

        {/* Narrative & Visual Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-xs sm:text-sm text-charcoal-700 leading-relaxed">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">
              The Legend of Ustad Farooq & The Royal Bawarchikhana
            </h2>
            <p>
              Centuries ago, the Nawabs decreed that food must not merely nourish the body, but elevate the soul. Our master bawarchis preserve recipes handwritten in ancient Persian scripts, passed down through five generations of royal cooks.
            </p>
            <p>
              We eschew modern industrial shortcuts. Every pot of our <strong>Dal Makhani Kohinoor</strong> simmers over dying charcoal embers for 24 continuous hours, absorbing the smoky essence of deodar wood and cultured butter.
            </p>
            <div className="pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Taste the Royal Legacy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-soft-2xl border border-ivory-300">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
              alt="Royal Awadhi Cuisine Preparation"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent flex items-end p-6">
              <div className="text-ivory-50">
                <span className="text-xs uppercase font-bold tracking-widest text-saffron-400">Authentic Copper Handis</span>
                <h4 className="font-serif font-bold text-lg">Sealed with Whole-Wheat Pukht Dough</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Four Sacred Pillars */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-terracotta-600">Our Uncompromising Standards</span>
            <h3 className="font-serif font-bold text-3xl text-charcoal-900 mt-1">The Four Pillars of Our Kitchen</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center">
                <Flame className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-charcoal-900">Slow Charcoal Sigris</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Zero induction cooking. Meats and gravies slow-roast gently over natural wood and charcoal hearths.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-charcoal-900">Kashmiri Saffron & A2 Ghee</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Single-origin Pampore Mongra saffron and Saurashtra Gir cow hand-churned Bilona ghee.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-charcoal-900">100% Preservative Free</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                No artificial food coloring, emulsifiers, or frozen bases. Made fresh thrice daily in limited batches.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-ivory-300 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-charcoal-900">Shahi Mehman-Nawazi</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Hospitality modeled on royal court protocols. Pure brass serveware, fragrant rose ittar, and live sitar ragas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
