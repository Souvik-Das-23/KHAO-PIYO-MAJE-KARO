import React, { useRef, useEffect } from 'react';
import { Search, X, Sparkles, Flame, Award, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MenuHero = ({ 
  searchTerm, 
  setSearchTerm, 
  suggestions, 
  onSelectSuggestion,
  showSuggestions,
  setShowSuggestions
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowSuggestions]);

  const quickSearchTags = [
    { label: "Galouti Kebab", term: "Galouti" },
    { label: "Dum Biryani", term: "Biryani" },
    { label: "Nihari", term: "Nihari" },
    { label: "Dal Makhani", term: "Dal" },
    { label: "Truffle Kulcha", term: "Kulcha" },
    { label: "Shahi Tukda", term: "Tukda" }
  ];

  return (
    <section className="bg-ivory-100 pt-10 pb-12 border-b border-ivory-300 relative overflow-hidden">
      {/* Decorative ambient glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-saffron-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-terracotta-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Subtle pill */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-terracotta-50 border border-terracotta-200/80 text-terracotta-700 text-xs font-semibold tracking-wider uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
          <span>The Royal Dastarkhwan Catalog</span>
        </div>

        {/* Regal Title */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-charcoal-900 tracking-tight mb-4">
          Grand Culinary Repertoire
        </h1>

        <p className="max-w-2xl mx-auto text-charcoal-600 text-sm sm:text-base leading-relaxed mb-8">
          Slow-simmered Awadhi gravies, charcoal-scorched kebabs, fragrant clay-pot dum biryanis, and artisanal leavened breads crafted with pure Bilona ghee.
        </p>

        {/* Live Search Bar with Suggestions */}
        <div ref={containerRef} className="max-w-xl mx-auto relative">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 absolute left-4 text-charcoal-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search royal dishes, kebabs, curries, biryani..."
              className="w-full pl-12 pr-10 py-3.5 rounded-full bg-white border border-ivory-300 text-charcoal-900 text-sm placeholder:text-charcoal-400 shadow-soft-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 text-charcoal-400 hover:text-charcoal-700 p-1 rounded-full transition-colors"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete / Suggestions Dropdown */}
          {showSuggestions && searchTerm.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-ivory-300 rounded-2xl shadow-soft-xl overflow-hidden z-50 text-left divide-y divide-ivory-200 animate-fadeIn">
              {suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/menu/${item.id}`}
                    onClick={() => onSelectSuggestion(item)}
                    className="p-3.5 flex items-center gap-3 hover:bg-ivory-50 transition-colors group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                        <h4 className="font-serif font-bold text-sm text-charcoal-900 group-hover:text-terracotta-600 truncate transition-colors">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-xs text-charcoal-500 truncate mt-0.5">
                        {item.shortDescription}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-sm text-charcoal-900">₹{item.price}</span>
                      <span className="block text-[10px] text-terracotta-600 font-semibold uppercase">
                        View Dish
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-charcoal-500">
                  No royal delicacies matching "{searchTerm}". Try "Kebab", "Biryani" or "Nihari".
                </div>
              )}
            </div>
          )}

          {/* Quick Search Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
            <span className="text-charcoal-400 font-medium mr-1">Popular searches:</span>
            {quickSearchTags.map(tag => (
              <button
                key={tag.label}
                onClick={() => {
                  setSearchTerm(tag.term);
                  setShowSuggestions(false);
                }}
                className="px-2.5 py-1 rounded-full bg-ivory-200/70 hover:bg-ivory-300 border border-ivory-300 text-charcoal-700 transition-colors"
              >
                {tag.label}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
