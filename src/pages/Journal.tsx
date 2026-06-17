import React from 'react';
import { ActivePage } from '../types';

interface JournalProps {
  setActivePage: (page: ActivePage) => void;
}

export default function Journal({ setActivePage }: JournalProps) {
  return (
    <section className="py-20 bg-brand-beige font-sans animate-fade-in uppercase">
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        {/* Header Title */}
        <div className="space-y-4 text-center">
          <span className="text-[10px] tracking-[0.3em] text-brand-gold uppercase font-bold">
            SOLECRAFT DESIGN ARCHIVES
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-brand-black leading-tight tracking-wide">
            Artisanal Journals & Styling Intel
          </h1>
          <div className="w-16 h-[1.5px] bg-brand-gold mx-auto my-4" />
          <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed tracking-wider max-w-xl mx-auto">
            A quarterly register exploring Portugal's custom cork lasts, full-grain burnishing, and premium shell cordovan patinas.
          </p>
        </div>

        {/* Article I */}
        <article className="space-y-6 pt-12 border-t border-brand-gray/30">
          <div className="aspect-[16/9] bg-brand-charcoal/5 overflow-hidden border border-brand-gray/20">
            <img
              src="https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop"
              alt="Lisbon Suede Selection Detail"
              className="w-full h-full object-cover filter brightness-95 scale-101 hover:scale-100 transition-transform duration-700"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-3">
            <span className="text-[9px] tracking-[0.25em] text-brand-gold font-bold">
              ATELIER REPORT I: THE GLOVE SLIPPER METHOD
            </span>
            <h2 className="font-serif text-2xl font-light text-brand-black hover:text-brand-gold transition-colors cursor-pointer">
              Uncovering the secrets of Tuscan calf suede
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/90 leading-relaxed font-light tracking-wide">
              For an elegant, supple sensation, our workshop masters forgo thick internal linings. This guarantees a glove-like out-of-the-box comfort with zero break-in friction, mapping organically to the foot's kinetic layout.
            </p>
          </div>
        </article>

        {/* Article II */}
        <article className="space-y-6 pt-16 border-t border-brand-gray/30">
          <div className="aspect-[16/9] bg-brand-charcoal/5 overflow-hidden border border-brand-gray/20">
            <img
              src="https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=1200"
              alt="Seam welting process"
              className="w-full h-full object-cover filter brightness-95 scale-101 hover:scale-100 transition-transform duration-700"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-3">
            <span className="text-[9px] tracking-[0.25em] text-brand-gold font-bold">
              ATELIER REPORT II: THE GOODYEAR STORM WELT
            </span>
            <h2 className="font-serif text-2xl font-light text-brand-black hover:text-brand-gold transition-colors cursor-pointer">
              An exercise in water resistance & resoleability
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/90 leading-relaxed font-light tracking-wide">
              Traditional Goodyear construction guarantees dynamic water deflection. By stitching a persistent leather welt around the outer frame, the midsole is sealed completely, allowing craftsmen to easily resole your footwear for decades of wear.
            </p>
          </div>
        </article>

      </div>
    </section>
  );
}
