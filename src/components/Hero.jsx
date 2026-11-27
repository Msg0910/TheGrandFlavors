import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Leaf, MessageCircle, CalendarCheck, Star, Clock, MapPin } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Hero({ onOpenReservation, onBrowseMenu }) {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
        {/* Left Content Column */}
        <motion.div
          className="lg:col-span-7 text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Verified Google Rating Pill */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full bg-[#10192D]/90 border border-[#EAB308]/35 px-4 py-1.5 text-xs sm:text-sm text-[#F8FAFC] backdrop-blur-md shadow-[0_0_24px_rgba(234,179,8,0.12)] mb-6"
          >
            <Star className="w-4 h-4 text-[#EAB308] fill-[#EAB308]" />
            <span className="font-semibold text-[#EAB308]">4.2 ★</span>
            <span className="text-[#94A3B8]">|</span>
            <span>1,259+ Google Reviews</span>
            <span className="text-[#94A3B8]">•</span>
            <span className="text-[#EAB308] font-medium">Mundra Road</span>
          </motion.div>

          {/* Royal Serif Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F8FAFC] leading-[1.12] tracking-tight mb-5"
          >
            Bhuj’s Iconic{' '}
            <span className="text-[#EAB308] italic font-semibold">Pure‑Veg</span>{' '}
            Multi‑Cuisine &amp; Family Dining Destination
          </motion.h1>

          {/* Verified Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 px-3 py-1 text-xs font-semibold text-[#10B981]">
              <Leaf className="w-3.5 h-3.5" />
              100% Pure Veg
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 px-3 py-1 text-xs font-semibold text-[#10B981]">
              <Sparkles className="w-3.5 h-3.5" />
              Jain Food Available
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10192D] border border-[#EAB308]/25 px-3 py-1 text-xs font-medium text-[#94A3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#EAB308]" />
              Mundra Road Landmark
            </span>
          </motion.div>

          {/* Verified Address & Hours */}
          <motion.div
            variants={itemVariants}
            className="text-sm text-[#94A3B8] max-w-xl mx-auto lg:mx-0 space-y-1.5 mb-8"
          >
            <p>
              Shop No. 1, Bhoomi Complex, Mundra Road, Opposite Reliance Petrol Pump, Aiya Nagar, Bhuj, Gujarat 370001
            </p>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F8FAFC]/90">
              <Clock className="w-4 h-4 text-[#EAB308] flex-shrink-0" />
              <span>
                Daily (Mon – Sun) • Lunch: <strong className="text-[#EAB308]">12:00 PM – 3:15 PM</strong> | Dinner:{' '}
                <strong className="text-[#EAB308]">7:15 PM – 11:30 PM</strong>
              </span>
            </p>
          </motion.div>

          {/* Dual CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBrowseMenu}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#EAB308] hover:bg-[#FACC15] px-7 py-3.5 text-sm font-bold text-[#080E1A] shadow-[0_0_28px_rgba(234,179,8,0.35)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order Direct on WhatsApp
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenReservation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#EAB308]/70 bg-[#10192D]/80 hover:bg-[#EAB308]/10 px-7 py-3.5 text-sm font-semibold text-[#EAB308] backdrop-blur-md transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Family / Party Table
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Royal Crown & Culinary Crest (Custom Inline SVG) */}
        <div className="lg:col-span-5 flex items-center justify-center py-6">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Ambient Sapphire-Gold Aura */}
            <div
              className="absolute inset-4 rounded-full blur-2xl opacity-60 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(234,179,8,0.28) 0%, rgba(16,25,45,0) 70%)',
              }}
            />

            {/* Outer Slow-Rotating Gold Orbital Ring (26s linear infinite) */}
            <motion.svg
              viewBox="0 0 320 320"
              className="w-72 h-72 sm:w-80 sm:h-80 absolute inset-0 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            >
              <defs>
                <linearGradient id="goldOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EAB308" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FACC15" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#EAB308" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <circle
                cx="160"
                cy="160"
                r="148"
                fill="none"
                stroke="url(#goldOrbit)"
                strokeWidth="1.5"
                strokeDasharray="10 8"
              />
              <circle
                cx="160"
                cy="160"
                r="128"
                fill="none"
                stroke="#EAB308"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              {/* Orbital spice nodes */}
              <circle cx="160" cy="12" r="4" fill="#EAB308" />
              <circle cx="308" cy="160" r="3" fill="#FACC15" />
              <circle cx="160" cy="308" r="4" fill="#EAB308" />
              <circle cx="12" cy="160" r="3" fill="#10B981" />
            </motion.svg>

            {/* Inner Counter-Rotating Spice Orbit Ring */}
            <motion.svg
              viewBox="0 0 260 260"
              className="w-56 h-56 sm:w-64 sm:h-64 absolute pointer-events-none"
              animate={{ rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="130"
                cy="130"
                r="102"
                fill="none"
                stroke="#EAB308"
                strokeOpacity="0.22"
                strokeWidth="1.25"
                strokeDasharray="3 9"
              />
              <path
                d="M130 22 L134 28 L130 34 L126 28 Z"
                fill="#EAB308"
                opacity="0.8"
              />
              <path
                d="M130 226 L134 232 L130 238 L126 232 Z"
                fill="#EAB308"
                opacity="0.8"
              />
            </motion.svg>

            {/* Centerpiece Crest: Minimalist Imperial Crown & Fine-Dining Cloche */}
            <div className="relative z-10 w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-[#10192D]/90 border border-[#EAB308]/40 backdrop-blur-md shadow-[0_0_40px_rgba(234,179,8,0.22)] flex flex-col items-center justify-center p-4">
              <svg
                viewBox="0 0 120 120"
                className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_0_12px_rgba(234,179,8,0.45)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Imperial Crown */}
                <path
                  d="M32 46L38 25L50 37L60 20L70 37L82 25L88 46H32Z"
                  stroke="#EAB308"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  fill="rgba(234,179,8,0.16)"
                />
                <circle cx="60" cy="17" r="2.5" fill="#FACC15" />
                <circle cx="37" cy="22" r="2" fill="#EAB308" />
                <circle cx="83" cy="22" r="2" fill="#EAB308" />

                {/* Fine-Dining Cloche Dome */}
                <path
                  d="M24 84C24 64.1177 40.1177 48 60 48C79.8823 48 96 64.1177 96 84H24Z"
                  stroke="#EAB308"
                  strokeWidth="2.4"
                  fill="rgba(234,179,8,0.08)"
                />
                {/* Cloche Handle */}
                <circle cx="60" cy="46" r="3.5" fill="#080E1A" stroke="#FACC15" strokeWidth="2" />
                {/* Cloche Shine Arc */}
                <path
                  d="M36 74C39 63 47 57 57 55"
                  stroke="#FACC15"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Serving Platter */}
                <path d="M16 89H104" stroke="#EAB308" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M26 94H94" stroke="#EAB308" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="font-heading text-xs tracking-[0.22em] uppercase text-[#EAB308] font-semibold -mt-1">
                Pure Veg Royal
              </span>
            </div>

            {/* 3 Floating Glassmorphism Micro-Badges (Staggered y: [-7, 7, -7]) */}
            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
              className="absolute -top-2 -left-2 sm:-left-8 z-20 rounded-xl bg-[#10192D]/90 border border-[#EAB308]/35 backdrop-blur-md px-3 py-2 shadow-xl flex items-center gap-2"
            >
              <Star className="w-3.5 h-3.5 text-[#EAB308] fill-[#EAB308] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#F8FAFC] whitespace-nowrap">
                4.2 ★ | 1,259+ Google Reviews
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              className="absolute top-1/2 -right-3 sm:-right-10 -translate-y-1/2 z-20 rounded-xl bg-[#10192D]/90 border border-[#10B981]/45 backdrop-blur-md px-3 py-2 shadow-xl flex items-center gap-2"
            >
              <Leaf className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#F8FAFC] whitespace-nowrap">
                100% Pure Veg &amp; Jain Kitchen
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
              className="absolute -bottom-2 left-2 sm:-left-4 z-20 rounded-xl bg-[#10192D]/90 border border-[#EAB308]/35 backdrop-blur-md px-3 py-2 shadow-xl flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#EAB308] flex-shrink-0" />
              <span className="text-[11px] font-semibold text-[#F8FAFC] whitespace-nowrap">
                Zero-Commission WhatsApp Order
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
