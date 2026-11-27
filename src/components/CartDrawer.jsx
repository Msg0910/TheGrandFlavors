import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Store, Truck, MapPin, User } from 'lucide-react';

export default function CartDrawer({ items, onQtyChange, onClose }) {
  const [orderType, setOrderType] = useState('Takeaway Pickup (Mundra Road)');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');

  const isDelivery = orderType.startsWith('Home Delivery');
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const itemLines = items.map(
      (i) => `• ${i.qty} x ${i.name} (₹${i.price}) = ₹${i.price * i.qty}`
    );

    const billText = [
      '*THE GRAND FLAVORS — MUNDRA ROAD, BHUJ*',
      'New Direct Order (Zero Commission)',
      '--------------------------------',
      `Order Type: ${orderType}`,
      `Customer Name: ${customerName.trim() || 'Guest'}`,
      isDelivery ? `Delivery Address: ${address.trim() || 'Bhuj'}` : 'Pickup: Shop No. 1, Bhoomi Complex, Mundra Road',
      '--------------------------------',
      '*Itemized Bill:*',
      ...itemLines,
      '--------------------------------',
      `*Grand Total: ₹${subtotal}*`,
      '',
      'Please confirm preparation time. Thank you!',
    ].join('\n');

    window.open(
      `https://wa.me/919529539595?text=${encodeURIComponent(billText)}`,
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
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Draggable Sheet */}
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
        {/* Drag Handle */}
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#EAB308]/35 cursor-grab active:cursor-grabbing flex-shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#EAB308]/20 flex-shrink-0">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
              Your Royal Order
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Zero-commission direct kitchen order • Drag down to close
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-full bg-[#080E1A] border border-[#EAB308]/25 text-[#F8FAFC] hover:border-[#EAB308] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5 pr-1">
          {items.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <ShoppingBag className="w-10 h-10 text-[#EAB308]/40 mx-auto" />
              <p className="text-sm font-medium text-[#F8FAFC]">Your plate is currently empty</p>
              <p className="text-xs text-[#94A3B8]">
                Add dishes from our Royal Paneer, Kathiyawadi Thalis, or Sizzlers menu.
              </p>
            </div>
          ) : (
            <>
              {/* Order Items */}
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#080E1A]/75 border border-[#EAB308]/20 p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#EAB308] font-medium mt-0.5">
                        ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => onQtyChange(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-[#10192D] border border-[#EAB308]/30 text-[#F8FAFC] hover:bg-[#EAB308] hover:text-[#080E1A] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[#F8FAFC]">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQtyChange(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-[#EAB308] text-[#080E1A] hover:bg-[#FACC15] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment Selector */}
              <form id="whatsapp-order-form" onSubmit={handleWhatsAppCheckout} className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Order Mode
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: 'Takeaway Pickup (Mundra Road)', short: 'Takeaway Pickup', sub: 'Mundra Road', icon: Store },
                    { label: 'Home Delivery (Bhuj)', short: 'Home Delivery', sub: 'Within Bhuj', icon: Truck },
                  ].map(({ label, short, sub, icon: Icon }) => {
                    const active = orderType === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setOrderType(label)}
                        className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'bg-[#EAB308]/15 border-[#EAB308] text-[#F8FAFC]'
                            : 'bg-[#080E1A]/60 border-[#EAB308]/20 text-[#94A3B8] hover:border-[#EAB308]/45'
                        }`}
                      >
                        <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-[#EAB308]' : 'text-[#94A3B8]'}`} />
                        <div>
                          <div className="text-xs font-bold leading-tight">{short}</div>
                          <div className="text-[10px] opacity-80">{sub}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Name Input */}
                <div className="relative">
                  <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Full Name *"
                    className="w-full rounded-xl bg-[#080E1A]/80 border border-[#EAB308]/25 pl-10 pr-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#EAB308]"
                  />
                </div>

                {/* Address Input */}
                {isDelivery && (
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3" />
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Complete Bhuj Delivery Address & Landmark *"
                      className="w-full rounded-xl bg-[#080E1A]/80 border border-[#EAB308]/25 pl-10 pr-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#EAB308]"
                    />
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Total + Send Order Button */}
        {items.length > 0 && (
          <div className="pt-4 border-t border-[#EAB308]/25 flex-shrink-0 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#94A3B8]">Itemized Total</span>
              <span className="text-2xl font-bold text-[#EAB308]">₹{subtotal}</span>
            </div>
            <button
              type="submit"
              form="whatsapp-order-form"
              className="flex items-center justify-center gap-2 w-full rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#080E1A] shadow-[0_0_24px_rgba(234,179,8,0.3)] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Send Order on WhatsApp
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
