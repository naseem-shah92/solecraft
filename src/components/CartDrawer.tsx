import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, color: string, size: string, change: number) => void;
  onRemoveFromCart: (productId: string, color: string, size: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Panel */}
        <div className="w-screen max-w-md bg-brand-beige border-l border-brand-gray/30 flex flex-col justify-between shadow-2xl animate-slide-in">
          {/* Header */}
          <div className="px-6 py-5 border-b border-brand-gray/30 flex items-center justify-between">
            <h2 className="text-sm font-serif font-semibold tracking-[0.2em] uppercase text-brand-black flex items-center gap-2">
              <span>Your Shopping Bag</span>
              <span className="text-[10px] font-mono text-white bg-brand-black px-2 py-0.5 font-bold border border-brand-gold">
                {cart.reduce((qty, item) => qty + item.quantity, 0)}
              </span>
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border border-brand-gray flex items-center justify-center text-brand-gray mb-2">
                  &#x1F45C;
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-brand-charcoal font-medium">
                  Your Bag is Vacant
                </h3>
                <p className="text-xs text-brand-charcoal/50 max-w-xs font-light leading-relaxed">
                  Refine your personal elegance by selecting masterpieces from our luxury catalogue.
                </p>
                <button
                  onClick={() => {
                    onClose();
                  }}
                  className="bg-brand-black hover:bg-brand-gold text-white px-6 py-3 text-[10px] tracking-widest uppercase font-medium transition-colors cursor-pointer"
                >
                  Shop Footwear
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`}
                  className="flex items-start gap-4 pb-6 border-b border-brand-gray/20 group relative"
                >
                  {/* Thumb image matching specific chosen color variant */}
                  <div className="w-20 h-24 overflow-hidden bg-white border border-brand-gray/20 flex-shrink-0">
                    <img
                      src={
                        item.product.colors.find((c) => c.name === item.selectedColor)
                          ?.images[0] || item.product.colors[0].images[0]
                      }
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
                    <p className="text-[10px] text-brand-charcoal/55 uppercase tracking-widest mt-1 font-light flex items-center gap-2">
                      <span>Col: {item.selectedColor}</span>
                      <span className="text-brand-gray">|</span>
                      <span>Size: {item.selectedSize}</span>
                    </p>
                    <p className="text-xs font-serif font-semibold text-brand-gold mt-2">
                      Rs. {item.product.price.toLocaleString()}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center mt-3 border border-brand-gray w-20 justify-between text-xs">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.selectedColor,
                            item.selectedSize,
                            -1
                          )
                        }
                        className="px-2 py-1 text-brand-charcoal/70 hover:text-brand-black transition-colors font-semibold cursor-pointer"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="font-mono text-xs">{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.selectedColor,
                            item.selectedSize,
                            1
                          )
                        }
                        className="px-2 py-1 text-brand-charcoal/70 hover:text-brand-black transition-colors font-semibold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Delete Option */}
                  <button
                    onClick={() =>
                      onRemoveFromCart(
                        item.product.id,
                        item.selectedColor,
                        item.selectedSize
                      )
                    }
                    className="absolute top-0 right-0 p-1 text-brand-charcoal/40 hover:text-brand-gold transition-colors cursor-pointer animate-fade-in"
                    aria-label="Remove item"
                  >
                    <Trash2 size={13} strokeWidth={1.5} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Subtotals & Proceed */}
          {cart.length > 0 && (
            <div className="bg-[#FAF9F6] border-t border-brand-gray/30 p-6 space-y-4">
              <div className="space-y-2 text-xs uppercase tracking-wider font-light">
                <div className="flex justify-between">
                  <span className="text-brand-charcoal/60">Cart Subtotal</span>
                  <span className="font-mono text-brand-black">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-charcoal/60">Express Hand-Delivery</span>
                  <span className="text-brand-gold font-serif font-medium">Complimentary</span>
                </div>
                <div className="border-t border-brand-gray/40 pt-3 flex justify-between text-sm font-semibold tracking-widest mt-2">
                  <span className="text-brand-black">Total Price</span>
                  <span className="font-mono text-brand-black">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onCheckout();
                  onClose();
                }}
                className="w-full bg-brand-black hover:bg-brand-gold text-white text-center py-4 text-[10px] tracking-widest uppercase font-semibold transition-colors flex items-center justify-center gap-2 mt-4 cursor-pointer"
              >
                <span>Checkout Safely</span>
                <ArrowRight size={13} />
              </button>

              <p className="text-[9px] text-center text-brand-charcoal/40 uppercase tracking-widest pt-2">
                Processed with absolute digital SSL encryption
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
