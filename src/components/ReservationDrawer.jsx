import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Users, Clock, Sparkles, User } from 'lucide-react';

const inputBase =
  'w-full rounded-xl bg-[#080E1A]/80 border border-[#EAB308]/25 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#EAB308] transition-colors';

export default function ReservationDrawer({ onClose }) {
  const [form, setForm] = useState({
    name: '',
    date: '',
    slot: 'Dinner 7:15–11:30 PM',
    guests: 4,
    occasion: 'Family Dinner',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      '*THE GRAND FLAVORS — TABLE RESERVATION*',
      'Mundra Road, Bhuj',
      '--------------------------------',
      `Guest Name: ${form.name.trim() || 'Guest'}`,
      `Date: ${form.date || 'Today'}`,
      `Dining Slot: ${form.slot}`,
      `Guest Count: ${form.guests} Guests`,
      `Occasion: ${form.occasion}`,
      '--------------------------------',
      'Please confirm table availability. Thank you!',
    ].join('\n');

    window.open(
      `https://wa.me/919529539595?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        className="relative w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#10192D] border border-[#EAB308]/35 p-5 sm:p-6 shadow-2xl max-h-[90vh] flex flex-col"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.45 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120) onClose();
        }}
        initial={{ y: '100%' }}
        animate={{ y: 0, transition: { type: 'spring', stiffness: 320, damping: 32 } }}
        exit={{ y: '100%', transition: { duration: 0.2 } }}
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#EAB308]/35 cursor-grab active:cursor-grabbing flex-shrink-0" />

        <div className="flex items-center justify-between pb-3 border-b border-[#EAB308]/20 mb-4 flex-shrink-0">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
              Book Family &amp; Banquet Table
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Mundra Road • Instant WhatsApp confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation sheet"
            className="p-2 rounded-full bg-[#080E1A] border border-[#EAB308]/25 text-[#F8FAFC] hover:border-[#EAB308] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 overflow-y-auto pr-1">
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1">
              Guest Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                className={`${inputBase} pl-10`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#94A3B8] mb-1">
                Dining Date
              </label>
              <input
                type="date"
                name="date"
                required
                value={form.date}
                onChange={handleChange}
                className={inputBase}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A3B8] mb-1">
                Guest Count
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  name="guests"
                  min="1"
                  max="60"
                  required
                  value={form.guests}
                  onChange={handleChange}
                  className={`${inputBase} pl-10`}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#EAB308]" />
              Dining Slot
            </label>
            <select name="slot" value={form.slot} onChange={handleChange} className={inputBase}>
              <option value="Lunch 12:00–3:15 PM">Lunch 12:00–3:15 PM</option>
              <option value="Dinner 7:15–11:30 PM">Dinner 7:15–11:30 PM</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
              Occasion
            </label>
            <select name="occasion" value={form.occasion} onChange={handleChange} className={inputBase}>
              <option value="Family Dinner">Family Dinner</option>
              <option value="Birthday Party">Birthday Party</option>
              <option value="Kitty Party / Group">Kitty Party / Group</option>
            </select>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#080E1A] shadow-[0_0_24px_rgba(234,179,8,0.3)] transition-colors mt-2"
          >
            <Calendar className="w-4 h-4" />
            Confirm Table via WhatsApp
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
