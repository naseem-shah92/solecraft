import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="bg-white border-t border-[#D9D9D9]/30 py-24 px-6 md:px-12 font-sans overflow-hidden">
      <div className="max-w-4xl mx-auto border border-[#C9A76A]/40 p-10 md:p-16 text-center space-y-6 bg-[#F8F8F8] relative">
        {/* Subtle Luxury Corner Accents */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C9A76A]" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#C9A76A]" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#C9A76A]" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C9A76A]" />

        <div className="space-y-2">
          <span className="text-[10px] tracking-[0.3em] text-[#C9A76A] uppercase font-bold">
            JOIN THE SOLECRAFT CIRCLE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#000000] font-light tracking-wide mt-1">
            Exclusive releases & editorial updates
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#222222]/80 leading-relaxed max-w-xl mx-auto tracking-wide">
          Subscribe to enjoy early preview access to our seasonal handcrafted footwear capsules, limited leather allocations, and insights from Portuguese ateliers.
        </p>

        {subscribed ? (
          <div className="py-6 space-y-2 bg-[#C9A76A]/5 border border-[#C9A76A] rounded-sm max-w-md mx-auto animate-fadeIn duration-500">
            <span className="block text-[#C9A76A] text-sm font-semibold tracking-widest uppercase">
              SUBSCRIPTION APPLIED
            </span>
            <p className="text-[11px] text-[#222222] uppercase tracking-wider font-semibold">
              Welcome to the SoleCraft inner circle.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-4">
            <input
              required
              type="email"
              placeholder="ENTER YOUR EMAIL FOR CORRESPONDENCE..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white border border-neutral-300 px-4 py-3.5 text-[11px] tracking-wider text-black outline-none focus:border-[#C9A76A] placeholder-[#222222]/40"
            />
            <button
              type="submit"
              className="bg-[#222222] hover:bg-[#C9A76A] hover:text-black text-white px-8 py-3.5 text-[10px] tracking-widest uppercase font-bold transition-all cursor-pointer shadow-sm"
            >
              SUBSCRIBE
            </button>
          </form>
        )}

        <p className="text-[9px] text-[#222222]/35 tracking-wider uppercase font-semibold">
          By subscribing, you agree to our privacy framework and couture communications.
        </p>
      </div>
    </section>
  );
}
