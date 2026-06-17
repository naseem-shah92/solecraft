import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import Toast from './components/Toast.tsx';
import CartDrawer from './components/CartDrawer.tsx';
import WishlistDrawer from './components/WishlistDrawer.tsx';
import QuickViewModal from './components/QuickViewModal.tsx';

// Pages
import Home from './pages/Home.tsx';
import Shop from './pages/Shop.tsx';
import ProductDetail from './pages/ProductDetail.tsx';
import Checkout from './pages/Checkout.tsx';
import Journal from './pages/Journal.tsx';
import About from './pages/About.tsx';

// Data & Types
import { PRODUCTS, Product } from './data/products.ts';
import { CartItem, WishlistItem, ActivePage } from './types.ts';
import { Search, X, Sparkles } from 'lucide-react';

export default function App() {
  const [appLoading, setAppLoading] = useState(true);
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Cart State (Persisted in localStorage in real fashion)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Wishlist State (Persisted in localStorage)
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Quick View State
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);

  // Global Search overlay curtain state
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Toast System state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('solecraft_cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
      const storedWishlist = localStorage.getItem('solecraft_wishlist');
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } catch (e) {
      console.warn("Storage hydration bypassed.", e);
    }

    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    try {
      localStorage.setItem('solecraft_cart', JSON.stringify(updatedCart));
    } catch (e) {}
  };

  const saveWishlistToStorage = (updatedWishlist: WishlistItem[]) => {
    setWishlist(updatedWishlist);
    try {
      localStorage.setItem('solecraft_wishlist', JSON.stringify(updatedWishlist));
    } catch (e) {}
  };

  const showNotification = (msg: string) => {
    setToastMessage(msg);
  };

  const handleAddToCart = (newItem: {
    product: Product;
    selectedColor: string;
    selectedSize: string;
    quantity: number;
  }) => {
    const existingIdx = cart.findIndex(
      (item) =>
        item.product.id === newItem.product.id &&
        item.selectedColor === newItem.selectedColor &&
        item.selectedSize === newItem.selectedSize
    );

    let updated = [...cart];
    if (existingIdx > -1) {
      updated[existingIdx].quantity += newItem.quantity;
    } else {
      updated.push({
        product: newItem.product,
        selectedColor: newItem.selectedColor,
        selectedSize: newItem.selectedSize,
        quantity: newItem.quantity,
      });
    }

    saveCartToStorage(updated);
    showNotification(`ADDED TO CART: ${newItem.product.name} (SIZE ${newItem.selectedSize})`);
  };

  const handleUpdateQuantity = (
    productId: string,
    color: string,
    size: string,
    change: number
  ) => {
    const updated = cart
      .map((item) => {
        if (
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
        ) {
          const newQty = item.quantity + change;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    saveCartToStorage(updated);
  };

  const handleRemoveFromCart = (productId: string, color: string, size: string) => {
    const updated = cart.filter(
      (item) =>
        !(
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
        )
    );
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.product.id === product.id);
    let updated = [...wishlist];

    if (exists) {
      updated = updated.filter((item) => item.product.id !== product.id);
      showNotification(`REMOVED FROM CURATED ARCHIVE: ${product.name}`);
    } else {
      updated.push({ product });
      showNotification(`ARCHIVED SUCCESS: ${product.name}`);
    }

    saveWishlistToStorage(updated);
  };

  const handleRemoveFromWishlist = (productId: string) => {
    const updated = wishlist.filter((item) => item.product.id !== productId);
    saveWishlistToStorage(updated);
  };

  const handleQuickViewTrigger = (productId: string) => {
    setQuickViewProductId(productId);
    setQuickViewOpen(true);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOverlayOpen(false);
      setActivePage('shop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || null;
  const quickViewProduct = PRODUCTS.find((p) => p.id === quickViewProductId) || null;

  if (appLoading) {
    return (
      <div className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center text-center px-4 font-sans uppercase tracking-[0.25em]">
        <div className="space-y-6 animate-pulse">
          <span className="text-brand-gold text-[10px] tracking-[0.4em] font-medium block flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-brand-gold animate-spin" />
            SOLE_CRAFT ATELIER
          </span>
          <h2 className="text-white text-3xl font-serif tracking-widest leading-none">
            SoleCraft
          </h2>
          <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto"></div>
          <p className="text-brand-gray/40 text-[9px] tracking-widest">
            Milan &bull; Lahore &bull; Florence Sourcing
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col justify-between selection:bg-brand-gold selection:text-brand-black">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={cart.reduce((qty, item) => qty + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSearchClick={() => setSearchOverlayOpen(true)}
      />

      <main className={`flex-1 bg-[#F8F8F8] overflow-hidden ${activePage !== 'home' ? 'pt-28' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, filter: 'blur(4px)', y: 10 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(4px)', y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <Home
                products={PRODUCTS}
                setActivePage={setActivePage}
                setSelectedProductId={setSelectedProductId}
                onQuickView={handleQuickViewTrigger}
                onAddToWishlist={handleToggleWishlist}
                wishlistIds={wishlist.map((item) => item.product.id)}
              />
            )}

            {activePage === 'shop' && (
              <Shop
                products={PRODUCTS}
                setActivePage={setActivePage}
                setSelectedProductId={setSelectedProductId}
                onQuickView={handleQuickViewTrigger}
                onAddToWishlist={handleToggleWishlist}
                wishlistIds={wishlist.map((item) => item.product.id)}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            )}

            {activePage === 'product' && (
              <ProductDetail
                product={selectedProduct}
                setActivePage={setActivePage}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleToggleWishlist}
                wishlistIds={wishlist.map((item) => item.product.id)}
              />
            )}

            {activePage === 'checkout' && (
              <Checkout
                cart={cart}
                setActivePage={setActivePage}
                onClearCart={handleClearCart}
              />
            )}

            {activePage === 'journal' && (
              <Journal setActivePage={setActivePage} />
            )}

            {activePage === 'about' && (
              <About setActivePage={setActivePage} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setActivePage={setActivePage} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={() => {
          setActivePage('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={handleAddToCart}
        onQuickView={(pId) => {
          setWishlistOpen(false);
          handleQuickViewTrigger(pId);
        }}
      />

      <QuickViewModal
        isOpen={quickViewOpen}
        product={quickViewProduct}
        onClose={() => {
          setQuickViewOpen(false);
          setQuickViewProductId(null);
        }}
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleToggleWishlist}
        wishlistIds={wishlist.map((item) => item.product.id)}
      />

      {searchOverlayOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans flex flex-col justify-center bg-brand-black/95 text-white p-6 md:p-12 animate-fade-in uppercase">
          <button
            onClick={() => setSearchOverlayOpen(false)}
            className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors cursor-pointer"
            aria-label="Close search overlay"
          >
            <X size={20} />
          </button>

          <form onSubmit={handleSearchSubmit} className="max-w-4xl mx-auto w-full space-y-8 text-center md:text-left">
            <span className="text-brand-gold text-[10px] tracking-[0.3em] font-mono font-bold block">
              ATELIER ARCHIVE DIRECTORY SEARCH
            </span>
            <label className="text-3xl md:text-5xl font-serif text-white tracking-normal leading-tight block">
              What piece of architectural artistry do you seek?
            </label>
            
            <div className="flex items-center border-b-2 border-brand-charcoal focus-within:border-brand-gold py-4 transition-colors">
              <input
                type="text"
                autoFocus
                placeholder="TYPE KEYWORD (E.G. OXFORD, SUEDE, CHELSEA, SNEAKER)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xl md:text-3xl font-serif uppercase tracking-widest text-white w-full focus:outline-none placeholder-brand-charcoal"
              />
              <button
                type="submit"
                className="bg-brand-gold hover:bg-white text-brand-black font-semibold text-xs tracking-widest font-sans px-8 py-4 transition-colors cursor-pointer"
              >
                DISCOVER
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-[9px] tracking-widest font-mono text-brand-gray/40 pt-4 justify-center md:justify-start">
              <span className="text-brand-gold">RECOMMENDED ARCHIVES:</span>
              <button type="button" onClick={() => { setSearchQuery('OXFORD'); }} className="hover:text-white transition-colors underline">OXFORDS</button>
              <button type="button" onClick={() => { setSearchQuery('CHELSEA'); }} className="hover:text-white transition-colors underline">CHELSEA BOOTS</button>
              <button type="button" onClick={() => { setSearchQuery('LOAFER'); }} className="hover:text-white transition-colors underline">LOAFERS</button>
              <button type="button" onClick={() => { setSearchQuery('SUEDE'); }} className="hover:text-white transition-colors underline">SUEDE MATERIALS</button>
            </div>
          </form>
        </div>
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
