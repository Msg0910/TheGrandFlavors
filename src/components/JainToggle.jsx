import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf } from 'lucide-react';

export default function JainToggle({ enabled, onChange }) {
  return (
    <div className="flex items-center justify-between sm:justify-end gap-3">
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full border transition-colors ${
            enabled
              ? 'bg-[#10B981]/20 border-[#10B981]/60 text-[#10B981]'
              : 'bg-[#10192D] border-[#EAB308]/25 text-[#94A3B8]'
          }`}
        >
          <Leaf className="w-3.5 h-3.5" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">
            Jain Only
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={enabled ? 'on' : 'off'}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className={`text-[10px] font-medium ${enabled ? 'text-[#10B981]' : 'text-[#94A3B8]'}`}
            >
              {enabled ? 'Showing Jain-friendly dishes' : 'All pure-veg dishes'}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Filter Jain Only dishes"
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-200 ${
          enabled
            ? 'bg-[#10B981] border-[#EAB308]/70 shadow-[0_0_16px_rgba(16,185,129,0.45)]'
            : 'bg-[#10192D] border-[#EAB308]/35'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 600, damping: 30 }}
          className={`inline-block h-5 w-5 rounded-full shadow-md ${
            enabled ? 'ml-auto bg-[#F8FAFC]' : 'mr-auto bg-[#EAB308]'
          }`}
        />
      </button>
    </div>
  );
}
