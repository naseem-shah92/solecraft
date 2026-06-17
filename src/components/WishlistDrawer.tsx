import React from 'react';
import { X, ShoppingBag, Eye } from 'lucide-react';
import { WishlistItem } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: WishlistItem[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (item: any) => void;
  onQuickView: (productId: string) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background Mask */}
      <div
        className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Sliding Panel */}
        <div className="w-screen max-w-md bg-brand-beige border-l border-brand-gray/30 flex flex-col justify-between shadow-2xl animate-slide-in">
          {/* Header */}
          <div className="px-6 py-5 border-b border-brand-gray/30 flex items-center justify-between">
            <h2 className="text-sm font-serif font-semibold tracking-[0.2em] uppercase text-brand-black flex items-center gap-2">
              <span>Your Curated Wishlist</span>
              <span className="text-[10px] font-mono text-brand-gold bg-brand-gold/10 px-2 py-0.5 font-bold">
                {wishlist.length}
              </span>
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border border-brand-gray flex items-center justify-center text-brand-gray mb-2">
                  &#x2661;
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-brand-charcoal font-medium">
                  Your Archive is Empty
                </h3>
                <p className="text-xs text-brand-charcoal/50 max-w-xs font-light leading-relaxed">
                  Save pieces while scouring the catalog to view or purchase them here.
                </p>
                <button
                  onClick={() => {
                    onClose();
                  }}
                  className="bg-brand-black hover:bg-brand-gold text-white px-6 py-3 text-[10px] tracking-widest uppercase font-medium transition-colors cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-start gap-4 pb-6 border-b border-brand-gray/20 group relative"
                >
                  {/* Image */}
                  <div className="w-20 h-24 overflow-hidden bg-white border border-brand-gray/20 flex-shrink-0 relative">
                    <img
                      src={item.product.colors[0].images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info details */}
                  <div className="flex-1 min-w-0 pr-8">
                    <h4 className="text-sm font-serif font-medium text-brand-charcoal truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-brand-charcoal/60 uppercase tracking-widest mt-1 font-light">
                      {item.product.category}
                    </p>
                    <p className="text-xs font-serif font-semibold text-brand-gold mt-2">
                      Rs. {item.product.price.toLocaleString()}
                    </p>

                    <div className="flex items-center gap-3 mt-4 text-[10px] uppercase tracking-wider font-semibold">
                      <button
                        onClick={() => {
                          onAddToCart({
                            product: item.product,
                            selectedColor: item.product.colors[0].name,
                            selectedSize: '8', // Default starter size
                            quantity: 1,
                          });
                          onRemoveFromWishlist(item.product.id);
                        }}
                        className="text-brand-black hover:text-brand-gold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <ShoppingBag size={11} />
                        Add To Cart
                      </button>
                      <span className="text-brand-gray">|</span>
                      <button
                        onClick={() => onQuickView(item.product.id)}
                        className="text-brand-charcoal/70 hover:text-brand-black flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Eye size={11} />
                        View
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveFromWishlist(item.product.id)}
                    className="absolute top-0 right-0 p-1 text-brand-charcoal/40 hover:text-brand-black transition-colors cursor-pointer"
                    aria-label="Remove item"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer of Drawer */}
          {wishlist.length > 0 && (
            <div className="bg-[#FAF9F6] border-t border-brand-gray/30 p-6 space-y-4">
              <button
                onClick={() => {
                  wishlist.forEach((w) => {
                    onAddToCart({
                      product: w.product,
                      selectedColor: w.product.colors[0].name,
                      selectedSize: '8',
                      quantity: 1,
                    });
                    onRemoveFromWishlist(w.product.id);
                  });
                  onClose();
                }}
                className="w-full bg-brand-black hover:bg-brand-gold text-white text-center py-4 text-[10px] tracking-widest uppercase font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={14} />
                Acquire Full Selection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
