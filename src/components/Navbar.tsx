import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { ActivePage } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSearchClick: () => void;
}

export default function Navbar({
  activePage,
  setActivePage,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSearchClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: ActivePage }[] = [
    { label: 'Shop', page: 'shop' },
    { label: 'Collections', page: 'home' }, // Points to Home's Collection section
    { label: 'Journal', page: 'journal' },
    { label: 'About', page: 'about' },
  ];

  const handleLinkClick = (page: ActivePage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (page === 'home') {
      setTimeout(() => {
        const collectionsSec = document.getElementById('collections-section');
        if (collectionsSec) {
          collectionsSec.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const isDarkHeader = activePage === 'home' && !isScrolled && !mobileMenuOpen;

  return (
    <header className={`w-full z-40 fixed top-0 left-0 transition-all duration-300 ${
      mobileMenuOpen
        ? 'bg-[#F5F5F7]'
        : isScrolled 
          ? 'bg-[#F5F5F7]/75 backdrop-blur-xl border-b border-brand-charcoal/[0.06] shadow-sm shadow-brand-black/[0.005]' 
          : 'bg-transparent border-none'
    }`}>
      {/* Luxury Minimal Banner */}
      <div className="w-full bg-brand-black text-[#F8F8F8] text-[9px] uppercase tracking-[0.25em] py-2 text-center font-serif flex items-center justify-center gap-2">
        <span className="w-1 h-1 bg-brand-gold rounded-full inline-block animate-pulse"></span>
        Complimentary Signature Hand-Delivery Across Pakistan
        <span className="w-1 h-1 bg-brand-gold rounded-full inline-block animate-pulse"></span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo - Elegant serif heading */}
        <button
          onClick={() => handleLinkClick('home')}
          className={`text-2xl font-serif font-semibold tracking-wide hover:opacity-85 transition-opacity duration-200 cursor-pointer animate-blur-fade-up ${
            isDarkHeader ? 'text-white' : 'text-brand-black'
          }`}
          style={{ animationDelay: '0ms' }}
          id="brand-logo"
        >
          {/* Subtle branding touch */}
          SoleCraft
        </button>

        {/* Central Floating Pill Capsule Navigation (as requested, like LinkFlow) */}
        <div 
          className="hidden md:flex items-center bg-[#FCFCFD]/90 backdrop-blur-md border border-brand-charcoal/[0.08] px-1 py-1 h-11 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] animate-blur-fade-up"
          style={{ animationDelay: '150ms' }}
          id="central-floating-pill"
        >
          {navLinks.map((link, idx) => {
            const isActive =
              activePage === link.page ||
              (link.page === 'home' && activePage === 'home');
            return (
              <button
                key={link.label}
                id={`nav-${link.label.toLowerCase()}`}
                onClick={() => handleLinkClick(link.page)}
                className={`px-4.5 py-1.5 text-[10.5px] uppercase tracking-[0.16em] font-sans font-medium transition-all duration-300 rounded-full cursor-pointer flex items-center h-full select-none ${
                  isActive
                    ? 'bg-brand-black text-[#F8F8F8] font-semibold shadow-[0_3px_12px_rgba(12,0,1,0.22)]'
                    : 'text-brand-charcoal/70 hover:text-brand-black hover:bg-brand-black/5'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right Corner: Editorial Actions & Counter Bags in Liquid Glass Containers */}
        <div className={`flex items-center gap-4 ${isDarkHeader ? 'text-white' : 'text-brand-black'}`}>
          <button
            id="nav-search-btn"
            onClick={onSearchClick}
            className={`liquid-glass p-2 px-3.5 h-10 rounded-full flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-widest hover:text-brand-gold transition-all cursor-pointer animate-blur-fade-up ${
              isDarkHeader ? 'border-white/10 hover:bg-white/10' : 'border-brand-charcoal/10 hover:bg-brand-black/5'
            }`}
            style={{ animationDelay: '350ms' }}
            aria-label="Search items"
          >
            <Search size={15} strokeWidth={2} />
            <span className="hidden sm:inline">SEARCH</span>
          </button>

          <div className="relative" style={{ animationDelay: '400ms' }}>
            <button
              id="nav-wishlist-btn"
              onClick={onOpenWishlist}
              className={`liquid-glass p-2 h-10 w-10 rounded-full flex items-center justify-center hover:text-brand-gold transition-all cursor-pointer animate-blur-fade-up ${
                isDarkHeader ? 'border-white/10 hover:bg-white/10' : 'border-brand-charcoal/10 hover:bg-brand-black/5'
              }`}
              style={{ animationDelay: '0ms' }}
              aria-label="Favorites list"
            >
              <Heart size={16} strokeWidth={2} />
            </button>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-white font-mono text-[9px] h-5 w-5 rounded-full flex items-center justify-center font-bold shadow-[0_2px_6px_rgba(0,0,0,0.15)] ring-2 ring-white">
                {wishlistCount}
              </span>
            )}
          </div>

          <div className="relative" style={{ animationDelay: '450ms' }}>
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className={`liquid-glass p-2 h-10 w-10 rounded-full flex items-center justify-center hover:text-brand-gold transition-all cursor-pointer animate-blur-fade-up ${
                isDarkHeader ? 'border-white/10 hover:bg-white/10' : 'border-brand-charcoal/10 hover:bg-brand-black/5'
              }`}
              style={{ animationDelay: '0ms' }}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={16} strokeWidth={2} />
            </button>
            {cartCount > 0 && (
              <span className={`absolute -top-1.5 -right-1.5 font-mono text-[9px] h-5 w-5 rounded-full flex items-center justify-center font-bold shadow-[0_2px_6px_rgba(0,0,0,0.15)] ring-2 ${
                isDarkHeader 
                  ? 'bg-brand-gold text-white ring-brand-black' 
                  : 'bg-brand-black text-white ring-white border border-brand-gold/30'
              }`}>
                {cartCount}
              </span>
            )}
          </div>

          {/* Hamburger Menu Mobile button */}
          <button
            id="mobile-menu-burger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-full hover:text-brand-gold transition-colors duration-200 cursor-pointer animate-blur-fade-up ${
              isDarkHeader ? 'text-white' : 'text-brand-black'
            }`}
            style={{ animationDelay: '350ms' }}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Editorial Fullscreen Draw-Over Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[112px] bg-brand-beige z-50 overflow-hidden flex flex-col justify-between px-8 py-10 border-t border-brand-gray/30 animate-fade-in">
          <div className="flex flex-col gap-8">
            <p className="text-[10px] tracking-[0.2em] font-mono text-brand-charcoal/40 uppercase">
              Browse Directory
            </p>
            <nav className="flex flex-col gap-6 text-2xl font-serif tracking-widest text-brand-black">
              {navLinks.map((link, idx) => (
                <button
                  key={link.label}
                  id={`mobile-nav-${link.label.toLowerCase()}`}
                  onClick={() => handleLinkClick(link.page)}
                  className="text-left py-2 hover:text-brand-gold transition-colors duration-200 flex items-center justify-between"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <span>{link.label}</span>
                  <span className="text-brand-gold text-lg">&#x2192;</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-brand-gray/30 pt-8 font-sans">
            <p className="text-[10px] tracking-widest uppercase text-brand-charcoal/50">
              SoleCraft Atelier
            </p>
            <p className="text-xs text-brand-charcoal/80 leading-relaxed max-w-xs font-light">
              Premium shoemakers of deep architectural poise and Italian leather excellence.
            </p>
            <p className="text-xs font-mono text-brand-gold mt-2">
              WhatsApp Support: +92 333 0207849
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
