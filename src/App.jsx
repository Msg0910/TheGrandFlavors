import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import JainToggle from './components/JainToggle.jsx';
import CategoryStrip from './components/CategoryStrip.jsx';
import MenuCard from './components/MenuCard.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import ReservationDrawer from './components/ReservationDrawer.jsx';
import Footer from './components/Footer.jsx';
import menuData from './data/menu.js';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Dishes');
  const [jainOnly, setJainOnly] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showReservation, setShowReservation] = useState(false);

  const filteredItems = menuData.filter((item) => {
    const categoryMatch =
      selectedCategory === 'All Dishes' || item.category === selectedCategory;
    const jainMatch = !jainOnly || item.jainAvailable;
    return categoryMatch && jainMatch;
  });

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateItemQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const scrollToMenu = () => {
    if (totalCount > 0) {
      setShowCart(true);
      return;
    }
    const el = document.getElementById('menu-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <ScrollProgress />
      <div className="relative min-h-screen flex flex-col bg-[#080E1A] text-[#F8FAFC] font-body"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(234, 179, 8, 0.13), transparent 60%)',
        }}
      >
        <Navbar
          cartCount={totalCount}
          onOpenCart={() => setShowCart(true)}
          onOpenReservation={() => setShowReservation(true)}
        />

        <main className="flex-1">
          <Hero
            onOpenReservation={() => setShowReservation(true)}
            onBrowseMenu={scrollToMenu}
          />

          {/* Menu Filter Bar */}
          <section id="menu-section" className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-6">
            <div className="rounded-2xl bg-[#10192D]/85 border border-[#EAB308]/25 backdrop-blur-md p-3 sm:p-4 space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                    Curated Pure‑Veg Menu
                  </h2>
                  <p className="text-xs text-[#94A3B8]">
                    Authentic Bhuj specialties • Zero-commission direct ordering
                  </p>
                </div>
                <JainToggle enabled={jainOnly} onChange={setJainOnly} />
              </div>

              <div className="border-t border-[#EAB308]/15 pt-3">
                <CategoryStrip
                  selected={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              </div>
            </div>
          </section>

          {/* Animated Menu Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, idx) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    index={idx}
                    onAdd={() => addToCart(item)}
                    cartItem={cartItems.find((i) => i.id === item.id)}
                    onQtyChange={updateItemQty}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12 rounded-2xl bg-[#10192D]/60 border border-[#EAB308]/20">
                <p className="text-sm text-[#94A3B8]">
                  No Jain-available dishes in this category. Switch to “All Dishes” or turn off “Jain Only”.
                </p>
              </div>
            )}
          </section>
        </main>

        <Footer />

        {/* Sticky Floating Cart Pill when items > 0 */}
        <AnimatePresence>
          {totalCount > 0 && !showCart && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md"
            >
              <button
                type="button"
                onClick={() => setShowCart(true)}
                className="w-full flex items-center justify-between rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-5 py-3.5 text-[#080E1A] font-bold shadow-[0_10px_30px_rgba(234,179,8,0.4)] transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm">
                  <ShoppingBag className="w-4 h-4" />
                  {totalCount} {totalCount === 1 ? 'Item' : 'Items'} • ₹{totalAmount}
                </span>
                <span className="text-xs uppercase tracking-wider font-extrabold">
                  Checkout on WhatsApp →
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCart && (
            <CartDrawer
              items={cartItems}
              onQtyChange={updateItemQty}
              onClose={() => setShowCart(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showReservation && (
            <ReservationDrawer onClose={() => setShowReservation(false)} />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
