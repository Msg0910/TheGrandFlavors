import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, CalendarHeart } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onOpenReservation }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#080E1A]/80 backdrop-blur-md border-b border-[#EAB308]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo with Glowing SVG Crown Emblem */}
        <a href="#top" className="flex items-center gap-3 group min-w-0">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#10192D] border border-[#EAB308]/40 shadow-[0_0_18px_rgba(234,179,8,0.2)] flex-shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-[#EAB308] drop-shadow-[0_0_6px_rgba(234,179,8,0.65)]"
            >
              <path
                d="M5 22L8 10L13 16L16 7L19 16L24 10L27 22H5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="rgba(234,179,8,0.18)"
              />
              <path d="M6 25.5H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="5.5" r="1.5" fill="currentColor" />
              <circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" />
              <circle cx="24.5" cy="8.5" r="1.2" fill="currentColor" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="font-heading text-lg sm:text-xl font-bold tracking-wide text-[#F8FAFC] leading-tight truncate">
              The Grand Flavors
            </div>
            <div className="text-[11px] text-[#94A3B8] tracking-wider uppercase hidden sm:block">
              Mundra Road • Bhuj
            </div>
          </div>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenReservation}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308]/60 bg-[#10192D]/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#EAB308] hover:bg-[#EAB308] hover:text-[#080E1A] transition-colors"
          >
            <CalendarHeart className="w-4 h-4" />
            <span>Reserve Table</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-4 py-2 text-xs sm:text-sm font-bold text-[#080E1A] shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#10B981] text-[11px] font-bold text-[#F8FAFC]"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
