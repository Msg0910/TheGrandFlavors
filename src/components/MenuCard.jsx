import React from 'react';
import { motion, useMotionValue, useTransform, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Leaf, Sparkles } from 'lucide-react';

export default function MenuCard({ item, index = 0, onAdd, cartItem, onQtyChange }) {
  const rotateMouseX = useMotionValue(0);
  const rotateMouseY = useMotionValue(0);
  const spotX = useMotionValue(150);
  const spotY = useMotionValue(100);

  const rotateX = useTransform(rotateMouseY, [-100, 100], [4, -4]);
  const rotateY = useTransform(rotateMouseX, [-100, 100], [-4, 4]);
  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(234, 179, 8, 0.14), transparent 75%)`;

  const inCart = Boolean(cartItem);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    spotX.set(localX);
    spotY.set(localY);
    rotateMouseX.set(localX - rect.width / 2);
    rotateMouseY.set(localY - rect.height / 2);
  };

  const handleMouseLeave = () => {
    rotateMouseX.set(0);
    rotateMouseY.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      whileTap={{ scale: 0.97 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#10192D]/95 border border-[#EAB308]/25 backdrop-blur-md p-5 overflow-hidden shadow-lg hover:border-[#EAB308]/55 transition-colors"
    >
      {/* Cursor-following radial gold spotlight sheen */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />

      <div className="relative z-10">
        {/* Category & Dietary Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Pure Veg Indicator Square */}
            <span
              title="100% Pure Veg"
              className="inline-flex items-center justify-center w-4 h-4 rounded-sm border border-[#10B981]"
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            </span>

            {item.jainAvailable && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#10B981]">
                <Leaf className="w-3 h-3" />
                Jain Available
              </span>
            )}

            {item.bestseller && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAB308]/15 border border-[#EAB308]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#EAB308]">
                <Sparkles className="w-3 h-3" />
                Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Dish Title */}
        <h3 className="font-heading text-xl font-bold text-[#F8FAFC] leading-snug mb-1.5">
          {item.name}
        </h3>

        {/* Dish Description */}
        <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
          {item.description}
        </p>
      </div>

      {/* Price & Morphing Add / Stepper Control */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#EAB308]/15">
        <div>
          <span className="text-lg font-bold text-[#EAB308]">
            {item.displayPrice ? item.displayPrice : `₹${item.price}`}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {inCart ? (
            <motion.div
              key="stepper"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="inline-flex items-center gap-1 rounded-full bg-[#080E1A] border border-[#EAB308]/60 p-1 shadow-[0_0_16px_rgba(234,179,8,0.2)]"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQtyChange(item.id, -1);
                }}
                aria-label="Decrease quantity"
                className="w-7 h-7 flex items-center justify-center rounded-full text-[#F8FAFC] hover:bg-[#EAB308] hover:text-[#080E1A] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <div className="w-6 h-6 overflow-hidden flex items-center justify-center relative">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={cartItem.qty}
                    initial={{ y: -14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 14, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="text-sm font-bold text-[#EAB308]"
                  >
                    {cartItem.qty}
                  </motion.span>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQtyChange(item.id, 1);
                }}
                aria-label="Increase quantity"
                className="w-7 h-7 flex items-center justify-center rounded-full bg-[#EAB308] text-[#080E1A] hover:bg-[#FACC15] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="add-btn"
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                onAdd();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#080E1A] shadow-[0_0_15px_rgba(234,179,8,0.25)] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
