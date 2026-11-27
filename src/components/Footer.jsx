import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Star, QrCode, Clock, ExternalLink } from 'lucide-react';

const reviews = [
  {
    id: 1,
    dish: 'Special Kaju Curry',
    text: 'The Grand Flavors Special Kaju Curry is unmatched in Bhuj — rich, creamy roasted cashews with authentic royal spices.',
    author: 'Ravi K.',
    rating: 5,
  },
  {
    id: 2,
    dish: 'Exotic Veg Sizzler',
    text: 'Smoking hot Exotic Veg Sizzlers and super attentive family hospitality. Easily our favorite weekend spot on Mundra Road.',
    author: 'Anita S.',
    rating: 5,
  },
  {
    id: 3,
    dish: 'Family Dining & Thalis',
    text: 'Clean pure-veg kitchen with great Jain food options. Deluxe Punjabi Thali and family seating make celebrations effortless.',
    author: 'Deepak M.',
    rating: 4,
  },
];

export default function Footer() {
  const carouselRef = useRef(null);

  return (
    <footer className="bg-[#10192D]/95 border-t border-[#EAB308]/25 backdrop-blur-md px-4 sm:px-6 pt-12 pb-10 mt-12">
      <div className="max-w-7xl mx-auto">
        {/* Table QR Self-Ordering Badge & Section Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAB308]/15 border border-[#EAB308]/45 px-4 py-1.5 text-xs font-bold text-[#EAB308] mb-3">
            <QrCode className="w-4 h-4" />
            Table QR Self‑Ordering Ready
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Loved by 1,259+ Diners Across Bhuj
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            4.2 ★ Google Rating • Drag or swipe guest stories below
          </p>
        </div>

        {/* Draggable 3-Card Guest Reviews */}
        <div ref={carouselRef} className="overflow-hidden mb-12">
          <motion.div
            drag="x"
            dragConstraints={carouselRef}
            dragElastic={0.15}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 cursor-grab active:cursor-grabbing"
          >
            {reviews.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-[#080E1A]/75 border border-[#EAB308]/25 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < r.rating
                              ? 'text-[#EAB308] fill-[#EAB308]'
                              : 'text-[#94A3B8]/30'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/30 rounded-full px-2.5 py-0.5">
                      {r.dish}
                    </span>
                  </div>
                  <p className="text-sm text-[#F8FAFC]/90 leading-relaxed mb-4">
                    “{r.text}”
                  </p>
                </div>
                <div className="text-xs font-semibold text-[#94A3B8]">
                  — {r.author} • Verified Guest
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Location & Hours Grid */}
        <div className="border-t border-[#EAB308]/20 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left items-start">
          <div>
            <div className="font-heading text-xl font-bold text-[#F8FAFC] mb-1">
              The Grand Flavors
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Bhuj’s Iconic Pure‑Veg Multi‑Cuisine &amp; Family Dining Destination. 100% Pure Veg &amp; Jain Food Available.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="font-semibold text-[#EAB308] uppercase tracking-wider text-xs">
              Visit Us on Mundra Road
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=The+Grand+Flavors+Bhoomi+Complex+Mundra+Road+Bhuj+Gujarat+370001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors justify-center md:justify-start"
            >
              <MapPin className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" />
              <span>
                Shop No. 1, Bhoomi Complex, Mundra Road, Opposite Reliance Petrol Pump, Aiya Nagar, Bhuj, Gujarat 370001
                <span className="inline-flex items-center gap-1 ml-1.5 text-[#EAB308] underline">
                  Directions <ExternalLink className="w-3 h-3" />
                </span>
              </span>
            </a>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="font-semibold text-[#EAB308] uppercase tracking-wider text-xs">
              Direct Reservations &amp; Hours
            </div>
            <div>
              <a
                href="tel:+919529539595"
                className="inline-flex items-center gap-2 text-[#F8FAFC] hover:text-[#EAB308] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#EAB308]" />
                +91 95295 39595
              </a>
            </div>
            <div className="inline-flex items-start gap-2 text-[#94A3B8] justify-center md:justify-start">
              <Clock className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" />
              <span>
                Daily (Mon – Sun)
                <br />
                Lunch: 12:00 PM – 3:15 PM | Dinner: 7:15 PM – 11:30 PM
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#EAB308]/10 text-center text-xs text-[#94A3B8]">
          © {new Date().getFullYear()} The Grand Flavors — Mundra Road, Bhuj. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
