import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  'All Dishes',
  'Royal Paneer & Kaju Mains',
  'Kathiyawadi & Thalis',
  'Sizzlers & Continental',
  'Chinese & Tandoor Starters',
  'South Indian & Beverages',
];

export default function CategoryStrip({ selected, onSelect }) {
  return (
    <nav
      aria-label="Menu Categories"
      className="w-full overflow-x-auto snap-x snap-mandatory no-scrollbar py-1"
    >
      <ul className="flex items-center gap-2 w-max">
        {categories.map((cat) => {
          const isActive = selected === cat;
          return (
            <li key={cat} className="snap-start flex-shrink-0">
              <motion.button
                type="button"
                onClick={() => onSelect(cat)}
                whileTap={{ scale: 0.96 }}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#080E1A]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] bg-[#10192D]/60 border border-[#EAB308]/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="grandFlavorsTab"
                    className="absolute inset-0 rounded-full bg-[#EAB308] shadow-[0_0_16px_rgba(234,179,8,0.35)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
