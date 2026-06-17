import React, { useState } from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';

interface QuickViewModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: any) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function QuickViewModal({
  isOpen,
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
}: QuickViewModalProps) {
  if (!isOpen || !product) return null;

  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState('8');

  const currentColorObj = product.colors.find((c) => c.name === selectedColor) || product.colors[0];
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const sizes = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5'];
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
      {/* Back Mask */}
      <div
        className="fixed inset-0 bg-brand-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Main Dialog Box */}
      <div className="relative bg-brand-beige w-full max-w-4xl shadow-2xl border border-brand-gray/30 md:grid md:grid-cols-2 overflow-hidden animate-fade-in my-8">
        {/* Close Button top-right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-brand-black/40 hover:bg-brand-black text-white p-2 rounded-full transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X size={16} />
        </button>

        {/* Column 1: Image Gallery */}
        <div className="bg-white flex flex-col justify-between p-6 md:p-8 border-r border-brand-gray/20">
          <div className="aspect-[5/6] w-full overflow-hidden relative shadow-sm border border-brand-gray/10">
            <img
              src={currentColorObj.images[currentImageIdx] || currentColorObj.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.labels && (
              <span className="absolute top-4 left-4 bg-white text-brand-black text-[9px] tracking-[0.2em] px-3 py-1.5 font-bold uppercase shadow-sm">
                {product.labels}
              </span>
            )}
          </div>

          {/* Color-Specific Thumbnails */}
          <div className="flex gap-2.5 mt-4 justify-center">
            {currentColorObj.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIdx(idx)}
                className={`w-14 h-16 overflow-hidden border transition-all ${
                  currentImageIdx === idx ? 'border-brand-gold scale-[1.03]' : 'border-brand-gray/40 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Column 2: Specs & Add Block */}
        <div className="p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-brand-charcoal/50 uppercase font-light">
                {product.category}
              </p>
              <h3 className="text-3xl font-serif tracking-tight text-brand-black mt-1">
                {product.name}
              </h3>
              <p className="text-lg font-serif font-semibold text-brand-gold mt-2">
                Rs. {product.price.toLocaleString()}
              </p>
            </div>

            <p className="text-xs text-brand-charcoal/80 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Colors Selection */}
            <div>
              <p className="text-[10px] tracking-widest text-[#222] font-semibold uppercase">
                Color: {selectedColor}
              </p>
              <div className="flex gap-3 mt-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      setSelectedColor(c.name);
                      setCurrentImageIdx(0);
                    }}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center p-0.5 transition-all ${
                      selectedColor === c.name ? 'border-brand-black ring-1 ring-brand-black' : 'border-brand-gray'
                    }`}
                    title={c.name}
                  >
                    <span
                      className="w-full h-full rounded-full inline-block shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Grid */}
            <div>
              <div className="flex justify-between items-center">
                <p className="text-[10px] tracking-widest text-[#222] font-semibold uppercase">
                  Size (US)
                </p>
                <span className="text-[10px] tracking-widest uppercase text-brand-gold underline cursor-pointer">
                  Size Guide
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-2.5">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2 px-1 text-xs font-mono font-medium border text-center transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-brand-black text-white border-brand-black font-semibold shadow-md'
                        : 'border-brand-gray/60 hover:border-brand-black text-brand-charcoal/80'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons footer */}
          <div className="space-y-3 mt-8">
            <button
              onClick={() => {
                onAddToCart({
                  product,
                  selectedColor,
                  selectedSize,
                  quantity: 1,
                });
                onClose();
              }}
              className="w-full bg-brand-black hover:bg-brand-gold text-white tracking-widest py-4 uppercase text-[10px] font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <ShoppingBag size={14} />
              Add To Cart
            </button>

            <button
              onClick={() => onAddToWishlist(product)}
              className={`w-full py-3.5 uppercase tracking-widest text-[9px] font-semibold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isWishlisted
                  ? 'border-brand-gold bg-brand-gold/5 text-brand-gold'
                  : 'border-brand-black/90 hover:bg-brand-black hover:text-white text-brand-charcoal'
              }`}
            >
              <Heart size={12} className={isWishlisted ? 'fill-brand-gold' : ''} />
              {isWishlisted ? 'IN YOUR WISHLIST' : 'ADD TO WISHLIST'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
