import React, { useState, useEffect } from 'react';
import { Star, Heart, ArrowLeft, ArrowRight, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import { ActivePage } from '../types';
import { Product } from '../data/products';
import { PRODUCTS } from '../data/products';

interface ProductDetailProps {
  product: Product | null;
  setActivePage: (page: ActivePage) => void;
  onAddToCart: (newItem: {
    product: Product;
    selectedColor: string;
    selectedSize: string;
    quantity: number;
  }) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function ProductDetail({
  product,
  setActivePage,
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
}: ProductDetailProps) {
  // If null fallback
  const activeProduct = product || PRODUCTS[0];

  // Selected parameters
  const [activeColor, setActiveColor] = useState<string>('');
  const [activeSize, setActiveSize] = useState<string>('8');
  const [activeImage, setActiveImage] = useState<string>('');
  
  // Accordion parameters
  const [openedTab, setOpenedTab] = useState<'spec' | 'care' | 'shipping' | null>('spec');

  // Zoom parameters
  const [zoomStyle, setZoomStyle] = useState({
    backgroundImage: '',
    backgroundPosition: 'center',
    display: 'none',
  });

  // Whenever product changes, mount default configurations
  useEffect(() => {
    if (activeProduct) {
      setActiveColor(activeProduct.colors[0].name);
      setActiveImage(activeProduct.colors[0].images[0]);
    }
  }, [activeProduct]);

  const isLiked = wishlistIds.includes(activeProduct.id);

  // Loupe calculator
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${x}% ${y}%`,
      display: 'block',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle((prev) => ({ ...prev, display: 'none' }));
  };

  const handleBagSubmit = () => {
    onAddToCart({
      product: activeProduct,
      selectedColor: activeColor,
      selectedSize: activeSize,
      quantity: 1,
    });
  };

  // Pre-filter similar items to show related section
  const relatedItems = PRODUCTS.filter(
    (item) => item.category === activeProduct.category && item.id !== activeProduct.id
  ).slice(0, 4);

  return (
    <section className="py-12 sm:py-20 font-sans uppercase bg-brand-beige text-brand-black animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Back Link Breadcrumbs */}
        <div className="text-[10px] tracking-widest text-[#222222]/50 mb-10 flex items-center space-x-2">
          <button onClick={() => setActivePage('home')} className="hover:text-black hover:underline transition">HOME</button>
          <span>/</span>
          <button onClick={() => setActivePage('shop')} className="hover:text-black hover:underline transition">SHOP ALL</button>
          <span>/</span>
          <span className="text-[#C9A76A] font-bold">{activeProduct.name.toUpperCase()}</span>
        </div>

        {/* Product details panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left: Image display & controls */}
          <div className="space-y-4">
            
            <div 
              className="relative overflow-hidden bg-brand-charcoal/5 pt-[115%] cursor-crosshair border border-brand-gray/30 group shadow-sm"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={activeImage || activeProduct.colors[0].images[0]}
                alt={activeProduct.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-350"
                referrerPolicy="no-referrer"
              />

              {/* Zoom lens container */}
              <div 
                className="absolute inset-0 bg-no-repeat pointer-events-none transition-shadow"
                style={{
                  ...zoomStyle,
                  backgroundSize: '220%', // Zoom coordinate power
                }}
              />

              {activeProduct.labels && (
                <span className="absolute top-4 left-4 bg-white text-brand-black border border-brand-gold text-[8px] font-bold tracking-widest px-2.5 py-0.5">
                  {activeProduct.labels.toUpperCase()}
                </span>
              )}

            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar">
              {activeProduct.colors.flatMap((c) => c.images).map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 aspect-[4/5] shrink-0 border-2 cursor-pointer transition-all ${
                    activeImage === imgUrl 
                      ? 'border-brand-gold p-0.5 scale-102 bg-white' 
                      : 'border-brand-gray/40 hover:border-black'
                  }`}
                >
                  <img src={imgUrl} className="w-full h-full object-cover" alt="Detail thumbnails" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

          </div>

          {/* Right: Specifications options and CTAs */}
          <div className="space-y-8 lg:sticky lg:top-24">
            
            {/* Title card */}
            <div className="space-y-2 pb-6 border-b border-brand-gray/30 animate-blur-fade-up" style={{ animationDelay: '100ms' }}>
              <span className="text-[10px] tracking-[0.25em] text-brand-gold font-bold">
                {activeProduct.material} / {activeProduct.category}
              </span>
              <h1 className="font-serif text-3.5xl sm:text-4.5xl leading-none font-light text-brand-black tracking-wide normal-case mt-2">
                {activeProduct.name}
              </h1>
              <div className="flex items-center space-x-1 pt-1.5">
                {[1, 2, 3, 4, 5].map((st) => (
                  <Star key={st} size={11} className="fill-brand-gold text-brand-gold" />
                ))}
                <span className="text-[9px] text-[#222222]/50 font-bold tracking-widest pl-1.5 font-mono">
                  HAND-Honed EXCELLENCE
                </span>
              </div>
              <p className="font-mono text-xl text-brand-gold font-bold pt-3">
                Rs. {activeProduct.price.toLocaleString()}
              </p>
            </div>

            {/* Story */}
            <p className="text-xs sm:text-sm text-[#242426]/80 leading-relaxed font-light normal-case tracking-wide animate-blur-fade-up" style={{ animationDelay: '200ms' }}>
              {activeProduct.story}
            </p>

            {/* Color buttons selection */}
            <div className="space-y-3 animate-blur-fade-up" style={{ animationDelay: '250ms' }}>
              <span className="block text-[10px] tracking-widest text-[#222222]/60 font-bold">
                COLORWAY ARCHIVE: <span className="text-black font-extrabold">{activeColor}</span>
              </span>
              <div className="flex space-x-3.5">
                {activeProduct.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                       setActiveColor(c.name);
                       setActiveImage(c.images[0]);
                    }}
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                      activeColor === c.name 
                        ? 'border-brand-gold scale-110 p-0.5' 
                        : 'border-brand-gray hover:border-black'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizing button blocks */}
            <div className="space-y-3 animate-blur-fade-up" style={{ animationDelay: '300ms' }}>
              <div className="flex justify-between items-center text-[10px] tracking-widest text-[#222222]/60 font-bold">
                <span>SELECT REGULAR US SIZE:</span>
                <span className="text-black border-b border-black font-bold text-[9px] cursor-pointer hover:text-brand-gold transition-colors">SIZE GUIDE</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5'].map((sizeCode) => (
                  <button
                    key={sizeCode}
                    onClick={() => setActiveSize(sizeCode)}
                    className={`py-3.5 border text-center text-xs font-semibold transition-all cursor-pointer ${
                      activeSize === sizeCode
                        ? 'bg-brand-black text-white border-brand-black font-black scale-[1.02] shadow-md'
                        : 'border-[#D9D9D9] hover:border-brand-black text-brand-charcoal hover:scale-[1.01]'
                    }`}
                  >
                    {sizeCode}
                  </button>
                ))}
              </div>
              <p className="text-[9px] text-[#222222]/50 font-semibold tracking-wider pt-1">
                If between sizes, we recommend prioritizing the lower half-size code.
              </p>
            </div>

            {/* Trigger buttons */}
            <div className="space-y-3.5 pt-4">
              <button
                onClick={handleBagSubmit}
                className="w-full bg-[#111111] hover:bg-brand-gold hover:text-black py-4.5 text-xs text-white font-bold tracking-[0.25em] transition-all duration-200 cursor-pointer shadow-md animate-blur-fade-up active:scale-[0.99]"
                style={{ animationDelay: '350ms' }}
              >
                ADD TO SHOPPING BAG
              </button>

              <button
                onClick={() => onAddToWishlist(activeProduct)}
                className="liquid-glass w-full flex items-center justify-center gap-2 py-4 text-xs font-bold tracking-widest text-brand-black hover:text-[#c3a165] cursor-pointer transition-all border border-brand-gold animate-blur-fade-up"
                style={{ animationDelay: '400ms' }}
              >
                <Heart size={13} className={isLiked ? 'fill-rose-600 text-rose-600 border-none' : ''} />
                <span>{isLiked ? 'REMOVE CURATION FAVOURITE' : 'ADD TO CURATED ARCHIVE'}</span>
              </button>
            </div>

            {/* spec Care and shipping tabs accordions */}
            <div className="space-y-2.5 pt-6 border-t border-brand-gray/30">
              
              <div className="border border-brand-gray/30 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenedTab(openedTab === 'spec' ? null : 'spec')}
                  className="w-full px-5 py-4 flex items-center justify-between text-xs tracking-widest font-bold text-brand-black"
                >
                  <span>SPECIFICATIONS</span>
                  <span className="text-brand-gold text-lg">{openedTab === 'spec' ? '−' : '+'}</span>
                </button>
                {openedTab === 'spec' && (
                  <div className="px-5 pb-5 pt-1 text-xs text-brand-charcoal/70 space-y-2.5 border-t border-brand-gray/10 animate-fade-in">
                    {activeProduct.specifications.map((sp, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-brand-gold mt-1 shrink-0">&bull;</span>
                        <span className="normal-case font-light leading-relaxed">{sp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border border-brand-gray/30 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenedTab(openedTab === 'care' ? null : 'care')}
                  className="w-full px-5 py-4 flex items-center justify-between text-xs tracking-widest font-bold text-brand-black"
                >
                  <span>MATERIALS & CARE</span>
                  <span className="text-brand-gold text-lg">{openedTab === 'care' ? '−' : '+'}</span>
                </button>
                {openedTab === 'care' && (
                  <div className="px-5 pb-5 pt-1 text-xs text-brand-charcoal/70 space-y-2.5 border-t border-brand-gray/10 animate-fade-in">
                    {activeProduct.materialsCare.map((cr, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-brand-gold mt-1 shrink-0">&raquo;</span>
                        <span className="normal-case font-light leading-relaxed">{cr}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border border-brand-gray/30 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenedTab(openedTab === 'shipping' ? null : 'shipping')}
                  className="w-full px-5 py-4 flex items-center justify-between text-xs tracking-widest font-bold text-brand-black"
                >
                  <span>SHIPPING & DELIVERY ALLOCATION</span>
                  <span className="text-brand-gold text-lg">{openedTab === 'shipping' ? '−' : '+'}</span>
                </button>
                {openedTab === 'shipping' && (
                  <div className="px-5 pb-5 pt-1 text-xs text-brand-charcoal/70 space-y-3.5 border-t border-brand-gray/10 animate-fade-in normal-case font-light leading-relaxed">
                    <p>
                      Each SoleCraft product order is allocated securely from our main logistic point. Please anticipate 2 to 4 working days delivery time across Karachi, Lahore, Islamabad, and outer regions.
                    </p>
                    <div className="flex items-center space-x-3 text-brand-black pt-1">
                      <ShieldCheck size={16} className="text-brand-gold shrink-0" />
                      <span className="text-[10px] tracking-widest font-bold uppercase">CASH ON DELIVERY VERIFIED</span>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* RELATED INTERACTIVE ITEMS GRID */}
        {relatedItems.length > 0 && (
          <div className="pt-24 border-t border-brand-gray/25 mt-24">
            <h3 className="font-serif text-2xl font-light text-brand-black mb-12 text-center sm:text-left">
              Related Masterpieces
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedItems.map((rp) => {
                const isRPLiked = wishlistIds.includes(rp.id);
                return (
                  <div 
                    key={rp.id}
                    className="group bg-white border border-brand-gray/30 flex flex-col justify-between hover:shadow-lg transition-all"
                  >
                    <div 
                      className="relative overflow-hidden pt-[120%] cursor-pointer"
                      onClick={() => {
                        setActivePage('product');
                        setActiveImage(rp.colors[0].images[0]);
                        setActiveColor(rp.colors[0].name);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <img src={rp.colors[0].images[0]} className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" alt={rp.name} referrerPolicy="no-referrer" />
                    </div>

                    <div className="p-4 space-y-1 bg-white">
                      <span className="text-[8px] tracking-wider text-brand-gold font-bold">{rp.material.toUpperCase()}</span>
                      <h4 className="font-serif text-xs font-semibold text-brand-black hover:text-brand-gold cursor-pointer normal-case transition-colors">{rp.name}</h4>
                      <div className="flex justify-between items-center pt-2">
                        <span className="font-mono text-[11px] font-bold">Rs. {rp.price.toLocaleString()}</span>
                        <span className="text-[9px] tracking-widest text-[#222222]/50 font-bold">VIEW ARCHIVE</span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
