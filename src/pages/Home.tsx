import React from 'react';
import { ArrowRight, ChevronRight, Eye, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ActivePage } from '../types';
import { Product } from '../data/products';

interface HomeProps {
  products: Product[];
  setActivePage: (page: ActivePage) => void;
  setSelectedProductId: (id: string) => void;
  onQuickView: (productId: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function Home({
  products,
  setActivePage,
  setSelectedProductId,
  onQuickView,
  onAddToWishlist,
  wishlistIds,
}: HomeProps) {
  
  const handleProductSelection = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans uppercase bg-brand-beige text-brand-black overflow-hidden">
      
      {/* 1. LUXURY EDITORIAL HERO */}
      <section className="relative h-[90vh] md:h-[95vh] w-full flex items-center justify-center overflow-hidden bg-neutral-950">
        
        {/* Background photo underlay - Cinematic Motion */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=1600&auto=format&fit=crop"
            alt="SoleCraft Handcrafted Oxfords"
            className="w-full h-full object-cover opacity-60 filter grayscale brightness-75 transition-transform duration-[1200ms] animate-ken-burns"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        </div>

        {/* Central Overlay Box */}
        <div className="relative z-10 text-center text-[#F8F8F8] px-6 max-w-4xl space-y-6 sm:space-y-8">
          <motion.span 
            initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="text-[10px] sm:text-xs tracking-[0.35em] text-brand-gold uppercase font-bold flex items-center justify-center gap-1.5 leading-none"
          >
            <Sparkles size={13} className="text-brand-gold" />
            HERITAGE SHOEMAKING COUTURIERS
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-wide text-white leading-none normal-case"
          >
            Step Into Excellence
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            className="font-sans text-xs sm:text-sm text-brand-gray/90 max-w-lg mx-auto font-light leading-relaxed tracking-wider normal-case"
          >
            Discover footwear engineered for those who demand architectural precision, uncompromised materials, and decades of resoleability.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="pt-4"
          >
            <button
              onClick={() => {
                setActivePage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white border border-brand-gold/70 tracking-[0.2em] px-10 py-4 text-xs font-bold transition-all duration-300 flex items-center justify-center space-x-2.5 mx-auto cursor-pointer"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Marginal metadata footer */}
        <div className="absolute bottom-8 left-8 right-8 justify-between items-center hidden sm:flex text-brand-gray/50 text-[9px] tracking-[0.2em] uppercase font-semibold select-none pointer-events-none">
          <span>DESIGNED IN LISBON</span>
          <span className="text-brand-gold/80 font-mono">LAHORE SOURCED HIDES</span>
          <span>SINCE 1982 COUTURES</span>
        </div>

      </section>

      {/* 2. BRAND MANIFESTO SECTION */}
      <section className="py-24 bg-white text-center border-b border-brand-gray/20">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto px-6 space-y-4"
        >
          <span className="text-[9px] tracking-[0.25em] text-brand-gold font-bold">
            SOLESTREET BRAND STATEMENT
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-black font-light tracking-wide leading-tight normal-case mt-1">
            Symmetric Perfection, Hand-Stitched Longevity
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto my-6" />
          <p className="font-sans text-xs sm:text-sm text-brand-charcoal/85 leading-relaxed tracking-wider max-w-2xl mx-auto normal-case font-light">
            Each SoleCraft creation is manufactured individually by third-generation artisans with oak-bark pit tanneries, natural cedarwood inserts, and custom cork structural balance that registers pressure. Truly permanent footwear.
          </p>
        </motion.div>
      </section>

      {/* 3. FOUR MASTERPIECE PREVIEW GRID */}
      <section className="py-24 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <span className="text-[10px] tracking-widest text-brand-gold font-bold">
                FINEST INVENTORIES
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-light text-brand-black tracking-wide normal-case">
                Seasonal Capsules
              </h2>
            </motion.div>
            
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                setActivePage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center space-x-2 text-xs font-bold tracking-wider hover:text-brand-gold transition-colors cursor-pointer"
            >
              <span>EXPLORE THE CURRENT CODES (24 PRODUCTS)</span>
              <ChevronRight size={14} className="group-hover:translate-x-1.5 transition-transform text-brand-gold" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((p, index) => {
              const isLiked = wishlistIds.includes(p.id);
              return (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, y: 40, filter: 'blur(5px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                  className="group relative bg-white border border-brand-gray/30 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
                >
                  {/* Photo with action triggers */}
                  <div 
                    className="relative overflow-hidden bg-brand-charcoal/5 pt-[125%] cursor-pointer"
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

                    {/* Mask elements */}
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
                        title="Add to Wishlist"
                      >
                        <Heart size={15} className={isLiked ? 'fill-rose-600 text-rose-600 border-none' : ''} />
                      </button>
                    </div>

                  </div>

                  {/* Pricing descriptions */}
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
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProductSelection(p.id);
                        }}
                        className="text-[9px] tracking-widest uppercase font-bold text-brand-black hover:text-brand-gold transition-colors cursor-pointer border-b border-black hover:border-brand-gold pb-0.5"
                      >
                        SPECIFICATION &rarr;
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. HISTORICAL STATS / PROPELLER SECTION */}
      <section className="py-24 bg-white border-t border-brand-gray/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Copy Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <span className="text-[10px] tracking-widest text-brand-gold font-bold">
                THE SENSORY PROTOCOL
              </span>
              <h2 className="font-serif text-3xl sm:text-4.5xl leading-tight font-light text-brand-black tracking-wide normal-case">
                Pristine needlework, Lisbon handcrafting, and zero filler materials.
              </h2>
              
              <p className="font-sans text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed tracking-wider normal-case font-light">
                SoleCraft materials represent premium resilience. Sourced carefully across traditional channels in Europe and Pakistan, our equine cordovans are and remain entirely robust.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 font-sans border-t border-brand-gray/10">
                <div className="space-y-1">
                  <span className="font-serif text-2xl font-bold text-brand-gold">140+</span>
                  <p className="text-[9px] tracking-widest text-[#222222]/70 font-semibold">
                    INDIVIDUAL STEPS PER SHOE
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-serif text-2xl font-bold text-brand-gold">100%</span>
                  <p className="text-[9px] tracking-widest text-[#222222]/70 font-semibold">
                    AUTHENTIQUE STITCHING PATTERNS
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setActivePage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-sans text-[11px] font-bold tracking-widest uppercase border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors cursor-pointer"
                >
                  ABOUT OUR SOURCING INTEGRATION &rarr;
                </button>
              </div>
            </motion.div>

            {/* Right side illustrations */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-brand-charcoal/5 border border-brand-gray/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=800"
                  alt="SoleCraft Portuguese master shoe construction"
                  className="w-full h-full object-cover filter brightness-95 hover:scale-[1.02] transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-1/2 aspect-square hidden sm:block bg-brand-beige p-2 border border-brand-gray/30 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=400"
                  className="w-full h-full object-cover"
                  alt="Detailed leather welts tools"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. EDITORIAL HIGHLIGHT BRAND REVIEW */}
      <section className="py-24 bg-brand-charcoal text-brand-beige text-center transition-all">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto px-6 space-y-6"
        >
          <span className="text-[10px] tracking-[0.3em] font-bold text-brand-gold font-sans block">
            ENDORSED REVIEWS
          </span>
          <p className="font-serif text-lg sm:text-2xl italic text-brand-gray font-light leading-relaxed normal-case">
            "A beautifully minimalistic Oxford. The double Goodyear construction provides absolute solidity, and the Pakistan-sourced leather gets a stunning patina."
          </p>
          <div className="w-8 h-[1px] bg-brand-gold mx-auto" />
          <div className="space-y-1">
            <h4 className="text-xs tracking-widest uppercase font-semibold text-white">THE WALL STREET POST</h4>
            <p className="text-[9px] tracking-wider text-brand-gold font-semibold uppercase">DESIGN JOURNAL PREVIEW</p>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
