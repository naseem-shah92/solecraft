import React, { useState } from 'react';
import { Search, Heart, Eye, ArrowUpDown, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage } from '../types';
import { Product } from '../data/products';

interface ShopProps {
  products: Product[];
  setActivePage: (page: ActivePage) => void;
  setSelectedProductId: (id: string) => void;
  onQuickView: (productId: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Shop({
  products,
  setActivePage,
  setSelectedProductId,
  onQuickView,
  onAddToWishlist,
  wishlistIds,
  searchQuery,
  setSearchQuery,
}: ShopProps) {
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string[]>([]);
  const [selectedColorHex, setSelectedColorHex] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>('newest');

  // Filtering calculations
  const filteredProducts = products.filter((p) => {
    // 1. Search Query
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const nameMatch = p.name.toLowerCase().includes(query);
      const catMatch = p.category.toLowerCase().includes(query);
      const matMatch = p.material.toLowerCase().includes(query);
      const colorMatch = p.colors.some((col) => col.name.toLowerCase().includes(query));
      if (!nameMatch && !catMatch && !matMatch && !colorMatch) return false;
    }

    // 2. Category selection
    if (selectedCategory !== 'All') {
      if (p.category !== selectedCategory) return false;
    }

    // 3. Materials
    if (selectedMaterial.length > 0) {
      if (!selectedMaterial.includes(p.material)) return false;
    }

    // 4. Color hex code
    if (selectedColorHex) {
      const matchesHex = p.colors.some((c) => c.hex.toLowerCase() === selectedColorHex.toLowerCase());
      if (!matchesHex) return false;
    }

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'alphabetical') return a.name.localeCompare(b.name);
    // Otherwise newest tags or default
    return a.labels === 'NEW ARRIVAL' ? -1 : 1;
  });

  const handleProductSelection = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMaterialToggle = (material: string) => {
    setSelectedMaterial((prev) =>
      prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]
    );
  };

  return (
    <section className="py-12 sm:py-20 font-sans uppercase bg-brand-beige text-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Editorial Titles */}
        <div className="space-y-3 mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.25em] text-brand-gold font-bold block"
          >
            ARCHIVE DIRECTORY CATALOGUE
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-brand-black tracking-wide normal-case"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs sm:text-sm text-brand-charcoal/70 max-w-2xl leading-relaxed tracking-wider font-light normal-case"
          >
            Discover our curated selection of handcrafted masterpieces under Portuguese woodlasts, French skin tans, and uncompromised symmetry.
          </motion.p>
        </div>

        {/* Layout splits */}
        <div className="lg:flex gap-12 items-start mt-6">
          
          {/* Side filter panel */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-64 shrink-0 space-y-8 bg-white border border-brand-gray/30 p-6 lg:p-6 mb-10 lg:mb-0 shadow-sm relative z-20"
          >
            
            <div className="flex items-center justify-between font-semibold">
              <span className="text-[11px] tracking-widest font-bold text-brand-black">FILTERS SEARCH</span>
              <Filter size={13} className="text-brand-gold" />
            </div>

            {/* Keyword block */}
            <div className="space-y-2.5 pt-4 border-t border-brand-gray/20">
              <span className="block text-[10px] tracking-widest text-[#242426]/60 font-bold">
                KEYWORD
              </span>
              <div className="relative">
                <input
                  type="text"
                  placeholder="FILTER BY KEYWORD..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="liquid-glass w-full px-3 py-2.5 text-[11px] tracking-wider text-black outline-none bg-white/30 h-10 border border-[#c3a165]/40 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-[10px] text-red-700 hover:font-bold z-10"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-3 pt-5 border-t border-brand-gray/20">
              <span className="block text-[10px] tracking-widest text-brand-charcoal/60 font-bold">
                CATEGORY
              </span>
              <div className="space-y-3">
                {['All', 'Oxfords & Derbies', 'Loafers', 'Boots', 'Sneakers', 'Monk Straps'].map((cat) => (
                  <label key={cat} className="flex items-center space-x-3 text-[11px] tracking-wider cursor-pointer font-semibold">
                    <input
                      type="checkbox"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="w-4.5 h-4.5 accent-brand-gold shadow-sm border-neutral-300 rounded-sm"
                    />
                    <span className={selectedCategory === cat ? 'text-black font-bold border-b border-brand-gold' : 'text-brand-charcoal/75'}>
                      {cat === 'All' ? 'ALL ARCHIVES' : cat.toUpperCase()}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="space-y-3 pt-5 border-t border-brand-gray/20">
              <span className="block text-[10px] tracking-widest text-[#222222]/60 font-bold">
                MATERIAL OUTLINE
              </span>
              <div className="space-y-3">
                {['Full-Grain Leather', 'Suede', 'Cordovan'].map((mat) => {
                  const isChecked = selectedMaterial.includes(mat);
                  return (
                    <label key={mat} className="flex items-center space-x-3 text-[11px] tracking-wider cursor-pointer font-semibold">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleMaterialToggle(mat)}
                        className="w-4.5 h-4.5 accent-brand-gold"
                      />
                      <span className={isChecked ? 'text-black font-bold' : 'text-brand-charcoal/75'}>
                        {mat.toUpperCase()}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Color circles */}
            <div className="space-y-3 pt-5 border-t border-brand-gray/20">
              <div className="flex justify-between items-center text-[10px] tracking-widest text-brand-charcoal/60 font-bold">
                <span>COLOUR BASE</span>
                {selectedColorHex && (
                  <button onClick={() => setSelectedColorHex(null)} className="text-[9px] text-red-700 font-bold">RESET</button>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { hex: '#F5F5F5', name: 'WHITE' },
                  { hex: '#111111', name: 'BLACK' },
                  { hex: '#4E3629', name: 'BROWN' },
                  { hex: '#6B1D2F', name: 'OXBLOOD' },
                  { hex: '#8C4A32', name: 'COGNAC' },
                  { hex: '#7A8275', name: 'SAGE' },
                ].map((col) => (
                  <button
                    key={col.hex}
                    onClick={() => setSelectedColorHex(col.hex)}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer shadow-sm transition-all ${
                      selectedColorHex === col.hex
                        ? 'border-brand-black ring-2 ring-brand-gold/60 p-0.5 scale-110'
                        : 'border-brand-gray/50 hover:border-black'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            {/* RESET BUTTON */}
            <div className="pt-6 border-t border-brand-gray/20">
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedMaterial([]);
                  setSelectedColorHex(null);
                  setSearchQuery('');
                  setSortBy('newest');
                }}
                className="liquid-glass w-full text-center py-2.5 text-[10px] tracking-widest uppercase hover:bg-white/10 transition-colors font-bold cursor-pointer border border-brand-gold"
              >
                RESET CATALOGUE FILTER
              </button>
            </div>

          </motion.aside>

          {/* Catalog Listings */}
          <div className="flex-1">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-brand-gray/20 pb-4 mb-8 gap-4">
              <p className="text-[10px] tracking-widest text-[#222222]/60 font-semibold font-sans">
                DISPLAYING <span className="font-bold text-black">{sortedProducts.length}</span> OF {products.length} MASTER DESIGNS
              </p>

              <div className="flex items-center space-x-3 font-semibold text-[10px] tracking-widest">
                <span className="text-[#222222]/60 flex items-center gap-1">
                  <ArrowUpDown size={12} />
                  SORT DIRECTION:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="liquid-glass bg-transparent py-1.5 px-3 uppercase text-[10px] outline-none text-black font-bold tracking-widest"
                >
                  <option value="newest" className="bg-white">RECENT RELEASES</option>
                  <option value="price-asc" className="bg-white">PKR PRICE: LOW TO HIGH</option>
                  <option value="price-desc" className="bg-white">PKR PRICE: HIGH TO LOW</option>
                  <option value="alphabetical" className="bg-white">ALPHABETICAL LISTINGS</option>
                </select>
              </div>
            </div>

            {/* Empty view */}
            {sortedProducts.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-24 text-center space-y-4"
              >
                <p className="font-serif italic text-lg text-[#222222]/55 lowercase">
                  no codes matches the selected filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMaterial([]);
                    setSelectedColorHex(null);
                    setSearchQuery('');
                  }}
                  className="bg-[#222222] hover:bg-brand-gold hover:text-black py-3 px-8 text-xs font-bold tracking-widest text-white cursor-pointer"
                >
                  CLEAR DIRECTORY SEARCH
                </button>
              </motion.div>
            )}

            {/* Staggered custom animations using Framer Motion */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {sortedProducts.map((p, index) => {
                  const isLiked = wishlistIds.includes(p.id);
                  return (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 25, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.05, 0.4) }}
                      key={p.id}
                      className="group bg-white border border-brand-gray/30 flex flex-col justify-between hover:shadow-xl hover:border-neutral-300 transition-all duration-300"
                    >
                      
                      {/* Visual photo Box */}
                      <div 
                        className="relative overflow-hidden bg-[#D9D9D9]/10 pt-[125%] cursor-pointer"
                        onClick={() => handleProductSelection(p.id)}
                      >
                        <img
                          src={p.colors[0].images[0]}
                          alt={p.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />

                        {p.labels && (
                          <span className="absolute top-4 left-4 bg-white text-brand-black border border-brand-gold text-[8px] font-bold tracking-widest px-2.5 py-0.5 z-10">
                            {p.labels.toUpperCase()}
                          </span>
                        )}

                        {/* Triggers overlay */}
                        <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-10">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickView(p.id);
                            }}
                            className="bg-white/95 hover:bg-brand-gold hover:text-black text-black w-10 h-10 flex items-center justify-center rounded-full shadow-lg transition-colors cursor-pointer"
                            title="Quick View"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToWishlist(p);
                            }}
                            className="bg-white/95 hover:bg-brand-gold hover:text-rose-600 text-black w-10 h-10 flex items-center justify-center rounded-full shadow-lg transition-colors cursor-pointer"
                            title="Favorite Save"
                          >
                            <Heart size={15} className={isLiked ? 'fill-rose-600 text-rose-600 border-none' : ''} />
                          </button>
                        </div>

                      </div>

                      {/* Metadata text lines */}
                      <div className="p-5 space-y-2">
                        <span className="text-[9px] tracking-widest uppercase text-brand-gold font-bold">
                          {p.material} / {p.category}
                        </span>
                        
                        <h3 
                          className="font-serif text-sm font-semibold text-brand-black line-clamp-1 hover:text-brand-gold transition-colors cursor-pointer normal-case"
                          onClick={() => handleProductSelection(p.id)}
                        >
                          {p.name}
                        </h3>

                        <p className="text-[10px] text-brand-charcoal/60 leading-tight tracking-wider line-clamp-1">
                          {p.colorName} Full Grain Finish
                        </p>

                        <div className="flex justify-between items-center pt-3 border-t border-brand-gray/10">
                          <span className="font-mono text-xs font-semibold text-brand-black">
                            Rs. {p.price.toLocaleString()}
                          </span>
                          
                          <button
                            onClick={() => handleProductSelection(p.id)}
                            className="text-[9px] tracking-widest uppercase font-bold text-brand-black hover:text-brand-gold transition-colors cursor-pointer border-b border-black hover:border-brand-gold pb-0.5"
                          >
                            PREVIEW &rarr;
                          </button>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
