import React from 'react';
import { ActivePage } from '../types';

interface AboutProps {
  setActivePage: (page: ActivePage) => void;
}

export default function About({ setActivePage }: AboutProps) {
  return (
    <section className="py-20 bg-brand-beige font-sans animate-fade-in uppercase">
      <div className="max-w-5xl mx-auto px-6 space-y-16">
        
        {/* Header Section */}
        <div className="space-y-4 text-center">
          <span className="text-[10px] tracking-[0.3em] text-brand-gold uppercase font-bold">
            THE STUDIO PORTFOLIO
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-brand-black leading-tight tracking-wide">
            A Heritage of Sourced Engineering
          </h1>
          <div className="w-16 h-[1.5px] bg-brand-gold mx-auto my-4" />
        </div>

        {/* Detailed Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-xs sm:text-sm leading-relaxed tracking-wider text-brand-charcoal font-light">
          <p>
            SoleCraft was organized to prove luxury footwear can escape the loop of trend-driven cycles. Instead of introducing hundreds of disposable plastic models, we concentrate on a pristine, curated catalogue of 24 handcrafted masterpieces.
          </p>
          <p>
            Every last profile is chiseled to mirror anatomical physics. Backed by solid cedar support, natural cork paste, and custom brass tension shanks, we deliver a shoe representing architectural longevity and uncompromised beauty.
          </p>
        </div>

        {/* Large Brand Image */}
        <div className="aspect-[21/9] bg-brand-charcoal/5 border border-brand-gray/30 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=1200&auto=format&fit=crop"
            alt="SoleCraft footwear gallery show display"
            className="w-full h-full object-cover filter brightness-95 scale-101 hover:scale-100 transition-transform duration-700"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Triple Principles Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white border border-brand-gray/30 p-10 mt-12 shadow-sm">
          <div className="space-y-2">
            <h4 className="font-serif text-xs tracking-widest uppercase text-brand-gold font-bold">
              ARCHITECTURAL LOGIC
            </h4>
            <p className="text-[11px] text-brand-charcoal/80 leading-relaxed md:px-4 font-light">
              Symmetric curves aligned strictly to organic weight loads. Zero decorative clutter.
            </p>
          </div>
          <div className="space-y-2 border-t md:border-t-0 md:border-x border-brand-gray/30 pt-6 md:pt-0">
            <h4 className="font-serif text-xs tracking-widest uppercase text-brand-gold font-bold">
              HONEST RESTRICTION
            </h4>
            <p className="text-[11px] text-brand-charcoal/80 leading-relaxed md:px-4 font-light">
              Strictly genuine calfskin, Lisboa Suede, and Shell Cordovan. Zero composite fillers.
            </p>
          </div>
          <div className="space-y-2 border-t md:border-t-0 pt-6 md:pt-0">
            <h4 className="font-serif text-xs tracking-widest uppercase text-brand-gold font-bold">
              EVERLASTING CODES
            </h4>
            <p className="text-[11px] text-brand-charcoal/80 leading-relaxed md:px-4 font-light">
              Designed to develop highly unique local patinas and be resoleable for multiple decades of wear.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <button
            onClick={() => setActivePage('shop')}
            className="bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer"
          >
            DISCOVER THE CATALOGUE
          </button>
        </div>

      </div>
    </section>
  );
}
