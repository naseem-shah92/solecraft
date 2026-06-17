import React from 'react';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#111111] text-brand-beige pt-20 pb-12 px-6 lg:px-12 border-t border-brand-charcoal">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Mock Screen Mimicking Section - Global Footer Design */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto pb-10 border-b border-brand-charcoal/80">
          <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-sans mb-3 font-semibold">
            Component Library
          </p>
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-white mb-5">
            Global Footer Design
          </h2>
          <p className="text-xs md:text-sm text-brand-gray/80 leading-relaxed font-sans max-w-xl font-light">
            A study in structural balance and editorial hierarchy. The SoleCraft footer leverages a minimalist multi-column grid to provide essential navigation while maintaining the brand's architectural clarity.
          </p>
        </div>

        {/* Feature Visual Photo matching screen center perfectly */}
        <div className="w-full h-80 md:h-[480px] overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=1800"
            alt="SoleCraft Handcrafted Minimal Leather Sneakers Study"
            className="w-full h-full object-cover grayscale brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-1000 ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80"></div>
          <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 flex flex-col md:flex-row md:items-end justify-between w-[calc(100%-48px)] md:w-[calc(100%-96px)]">
            <div className="max-w-md">
              <p className="text-[10px] tracking-[0.2em] uppercase font-mono text-brand-gold mb-2">
                Atelier Insight
              </p>
              <h3 className="text-2xl font-serif tracking-wide text-white mb-2">
                The Zenith White Sneaker Study
              </h3>
              <p className="text-xs text-brand-gray/60 leading-relaxed font-sans font-light">
                An investigation into visual geometry, utilizing single-hide box leather and vulcanized rubber outsoles.
              </p>
            </div>
            <button
              onClick={() => {
                setActivePage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-4 md:mt-0 bg-white hover:bg-brand-gold text-brand-black hover:text-white px-5 py-3 text-[10px] tracking-widest uppercase font-sans font-medium transition-colors duration-300 self-start"
            >
              Acquire Study
            </button>
          </div>
        </div>

        {/* 4-Column Editorial Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 pt-10 border-t border-brand-charcoal/40 font-sans text-xs">
          {/* Column 1: Atelier Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-gold">
              SoleCraft Atelier
            </h4>
            <p className="text-brand-gray/60 leading-relaxed font-light">
              Designing luxury footwear designed with architectural discipline, tailored manually by generational European masters.
            </p>
            <p className="text-white/80 font-mono text-[10px] mt-2">
              Atelier: DHA Phase 6, Lahore, Pakistan<br />
              Email: atelier@solecraft.com<br />
              Hotline: +92 333 0207849
            </p>
          </div>

          {/* Column 2: Directory */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-gold">
              The Collections
            </h4>
            <ul className="flex flex-col gap-2 text-brand-gray/80 hover:text-brand-beige transition-colors font-light">
              <li>
                <button
                  onClick={() => {
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Oxfords & Derbies
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Loafers
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Chelsea Boots
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Luxury Sneakers
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-gold">
              Concierge Service
            </h4>
            <ul className="flex flex-col gap-2 text-brand-gray/80 font-light">
              <li className="hover:text-white transition-colors cursor-pointer">International Sizing Guide</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bespoke Commissions</li>
              <li className="hover:text-white transition-colors cursor-pointer">Repair & Recrafting Atelier</li>
              <li className="hover:text-white transition-colors cursor-pointer">Complimentary Hand-Delivery</li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-gold">
              Newsletter Sign-Up
            </h4>
            <p className="text-brand-gray/60 leading-relaxed font-light">
              Join our exclusive inner roster to receive seasonal limited launch slots, private exhibitions, and design digests.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("You have been enrolled on the private list.");
              }}
              className="flex items-center border border-brand-charcoal/80 bg-brand-black/40 overflow-hidden mt-2"
            >
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                required
                className="bg-transparent w-full text-[10px] px-3 py-2 uppercase tracking-wider text-white focus:outline-none placeholder-brand-charcoal"
              />
              <button
                type="submit"
                className="bg-brand-gold hover:bg-white text-brand-black px-4 py-2 text-[10px] tracking-widest font-bold transition-colors"
              >
                JOIN
              </button>
            </form>
          </div>
        </div>

        {/* Footer Base bar */}
        <div className="border-t border-brand-charcoal/40 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-[0.1em] text-brand-charcoal font-mono uppercase">
          <p className="text-brand-gray/40 text-center md:text-left">
            &copy; {currentYear} SoleCraft Pakistan. All Private Rights Reserved.
          </p>
          <p className="text-brand-gold/60 mt-3 md:mt-0 text-center md:text-right">
            Curated in Architectural Balance &bull; Lahore
          </p>
        </div>
      </div>
    </footer>
  );
}
