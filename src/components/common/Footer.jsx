import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Sparkles, 
  Instagram, 
  Facebook, 
  Award,
  ShieldCheck
} from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/mockData';

export const Footer = () => {
  return (
    <footer className="bg-charcoal-900 text-ivory-200 pt-16 pb-10 border-t border-charcoal-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-500 to-terracotta-600 flex items-center justify-center text-ivory-100 shadow-soft-md">
                <span className="font-serif font-bold text-lg text-saffron-200">क</span>
              </div>
              <span className="font-serif font-bold text-xl text-ivory-50 tracking-tight">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-charcoal-400 text-sm leading-relaxed">
              {RESTAURANT_INFO.shortDesc}
            </p>
            <div className="flex items-center gap-2 text-saffron-400 text-xs font-semibold pt-1">
              <Award className="w-4 h-4" />
              <span>Michelin Recommended Selection • Award of Heritage 2026</span>
            </div>
          </div>

          {/* Opening hours & dining slots */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 font-semibold tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-terracotta-400" />
              Dining Hours
            </h4>
            <div className="space-y-2 text-sm text-charcoal-300">
              <div>
                <span className="block font-medium text-ivory-200">Afternoon Dastarkhwan</span>
                <span className="text-charcoal-400">{RESTAURANT_INFO.timings.lunch}</span>
              </div>
              <div>
                <span className="block font-medium text-ivory-200">Evening Candlelight Shahi Feast</span>
                <span className="text-charcoal-400">{RESTAURANT_INFO.timings.dinner}</span>
              </div>
              <p className="text-xs text-saffron-400/90 pt-1">
                {RESTAURANT_INFO.timings.days}
              </p>
            </div>
          </div>

          {/* Quick links & navigation */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 font-semibold tracking-wide">
              Culinary Journey
            </h4>
            <ul className="space-y-2 text-sm text-charcoal-300">
              <li>
                <Link to="/menu" className="hover:text-saffron-400 transition-colors">
                  Royal Kebab & Dum Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-saffron-400 transition-colors">
                  Our Culinary Lineage & Secrets
                </Link>
              </li>
              <li>
                <Link to="/reservation" className="hover:text-saffron-400 transition-colors">
                  Table & Private Diwan Reservations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-saffron-400 transition-colors">
                  Private Gatherings & Royal Catering
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-saffron-400 transition-colors flex items-center gap-1.5 text-xs text-charcoal-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Management & Kitchen Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Heritage address & contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50 font-semibold tracking-wide flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta-400" />
              The Haveli
            </h4>
            <p className="text-sm text-charcoal-300 leading-relaxed">
              {RESTAURANT_INFO.address}
            </p>
            <div className="space-y-1.5 text-sm text-charcoal-300 pt-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-saffron-400" />
                <span>{RESTAURANT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-saffron-400" />
                <span>{RESTAURANT_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-charcoal-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-charcoal-400 gap-4">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved. Crafted with pure saffron, A2 ghee & slow fire.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-ivory-200 cursor-pointer">Dietary Standards (Halal & Pure Desi Ghee)</span>
            <span>•</span>
            <span className="hover:text-ivory-200 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-ivory-200 cursor-pointer">Valet Parking Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
