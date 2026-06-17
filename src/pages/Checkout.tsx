import React, { useState } from 'react';
import { ShieldCheck, ClipboardCheck, ArrowLeft } from 'lucide-react';
import { ActivePage, CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  setActivePage: (page: ActivePage) => void;
  onClearCart: () => void;
}

export default function Checkout({ cart, setActivePage, onClearCart }: CheckoutProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    city: '',
    address: '',
  });
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 15000 ? 0 : 500;
  const grandTotal = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const { fullName, mobileNumber, city, address } = formData;
    if (!fullName || !mobileNumber || !city || !address) {
      alert('Please fill out all delivery fields.');
      return;
    }

    setIsPlacingOrder(true);

    const productListText = cart
      .map(
        (item) =>
          `- ${item.product.name} (Size: ${item.selectedSize}, Color: ${item.selectedColor}) [x${item.quantity}]`
      )
      .join('\n');

    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);

    const message = `Hello SoleCraft,

I would like to place an order.

Products:
${productListText}

Quantity:
${totalQty}

Total Amount:
Rs. ${grandTotal.toLocaleString()}

Customer Name:
${fullName}

Phone Number:
${mobileNumber}

City:
${city}

Address:
${address}

Please confirm my order.

Thank you.`;

    const finalUrl = `https://wa.me/923330207849?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      onClearCart();
      setIsPlacingOrder(false);
      setActivePage('home');
      window.open(finalUrl, '_blank');
    }, 1500);
  };

  return (
    <section className="py-16 sm:py-24 bg-brand-beige font-sans uppercase animate-fade-in">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Back Link */}
        <button
          onClick={() => setActivePage('shop')}
          className="flex items-center space-x-2 text-[10px] tracking-widest text-[#222222]/60 hover:text-black mb-8 cursor-pointer font-bold"
        >
          <ArrowLeft size={14} />
          <span>BACK TO THE ARCHIVE</span>
        </button>

        {/* Header Title */}
        <div className="space-y-2 text-center mb-12">
          <span className="text-[10px] tracking-widest text-brand-gold uppercase font-bold">
            SECURE PORTUGUESE ALLOCATION
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brand-black leading-none">
            Delivery Despatch
          </h1>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto my-3" />
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-brand-gray/30 p-12 text-center space-y-6 shadow-sm">
            <p className="font-serif italic text-lg text-brand-charcoal/60 lowercase">
              Your curations bag is currently empty.
            </p>
            <button
              onClick={() => setActivePage('shop')}
              className="bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white px-8 py-3 text-xs tracking-widest uppercase font-bold duration-200 cursor-pointer"
            >
              RETURN TO SHOPPING
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12">
            
            {/* Bag Review Card */}
            <div className="bg-white border border-brand-gray/30 p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="font-serif text-xs tracking-widest font-bold text-brand-black border-b border-brand-gray/20 pb-3">
                CURRENT BAG SPECIFICATION
              </h3>
              
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-start text-xs border-b border-brand-gray/10 pb-3">
                    <div className="space-y-1">
                      <span className="font-serif font-semibold text-[#000000] text-sm tracking-normal normal-case">
                        {item.product.name}
                      </span>
                      <p className="text-brand-charcoal/60 tracking-wider text-[10.5px]">
                        Size {item.selectedSize} / {item.selectedColor}
                      </p>
                    </div>
                    <div className="text-right font-mono text-xs text-brand-black">
                      <span className="font-bold">Rs. {(item.product.price * item.quantity).toLocaleString()}</span>
                      <p className="text-[10px] text-brand-charcoal/50 font-sans uppercase font-medium">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order total math */}
              <div className="space-y-2 pt-2 border-t border-brand-gray/30 font-semibold text-xs tracking-wider">
                <div className="flex justify-between text-brand-charcoal/60">
                  <span>SUBTOTAL UNITS</span>
                  <span className="font-mono">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-brand-charcoal/60">
                  <span>ATELIER DESPATCH</span>
                  <span className="font-mono">{shipping === 0 ? 'COMPLIMENTARY' : `Rs. ${shipping}`}</span>
                </div>
                <div className="flex justify-between text-brand-black text-sm font-serif font-bold pt-2 border-t border-brand-gray/30">
                  <span>ESTIMATED SUMMARY</span>
                  <span className="font-mono text-lg text-[#C9A76A]">Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Shipment Form Card */}
            <form onSubmit={handlePlaceOrder} className="bg-white border border-[#D9D9D9] p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="font-serif text-xs tracking-widest font-bold text-brand-black border-b border-brand-gray/20 pb-3">
                REGIONAL DELIVERIES METADATA
              </h3>

              <div className="bg-brand-black text-white py-3.5 px-4 text-[10px] tracking-widest font-bold flex items-center justify-between">
                <span>PREMIUM METHOD: CASH ON DELIVERY</span>
                <ShieldCheck size={14} className="text-brand-gold animate-pulse" />
              </div>

              {/* Input details */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] tracking-widest text-[#222222]/60 mb-1 font-bold">
                    Recipient Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-[#F8F8F8] border border-neutral-300 px-4 py-3.5 text-xs outline-none focus:border-brand-gold focus:bg-white text-black font-semibold uppercase tracking-wider"
                    placeholder="e.g. ADIL RASHID"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-widest text-[#222222]/60 mb-1 font-bold">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-[#F8F8F8] border border-neutral-300 px-4 py-3.5 text-xs outline-none focus:border-brand-gold focus:bg-white text-black font-semibold uppercase tracking-wider"
                      placeholder="e.g. 03330207849"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-[#222222]/60 mb-1 font-bold">
                      City / Station *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#F8F8F8] border border-neutral-300 px-4 py-3.5 text-xs outline-none focus:border-brand-gold focus:bg-white text-black font-semibold uppercase tracking-wider"
                      placeholder="e.g. LAHORE"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-[#222222]/60 mb-1 font-bold">
                    Recipient Address (Street / House / Sector) *
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-[#F8F8F8] border border-neutral-300 px-4 py-3.5 text-xs outline-none focus:border-brand-gold focus:bg-white text-black font-semibold uppercase tracking-wider"
                    placeholder="HOUSE NO. 12-A, LANE 3, DHA SECTOR E"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
              </div>

              {/* Order Submission */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => setActivePage('shop')}
                  className="w-full sm:w-1/2 text-center border border-[#222222]/40 py-4 text-xs tracking-widest font-bold hover:bg-neutral-100 transition"
                >
                  &larr; BACK PRODUCT INDEX
                </button>
                <button
                  type="submit"
                  disabled={isPlacingOrder}
                  className="w-full sm:w-1/2 bg-[#222222] hover:bg-brand-gold hover:text-black text-white font-bold py-4 text-xs tracking-[0.2em] transition disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <ClipboardCheck size={14} />
                  {isPlacingOrder ? 'DISPATCHING ORDER...' : 'SUBMIT ALLOCATION (WHATSAPP)'}
                </button>
              </div>

            </form>

          </div>
        )}

      </div>
    </section>
  );
}
