'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, X, MessageCircle, Phone, ZoomIn } from 'lucide-react';
import { BRAND_INFO, GALLERY_ITEMS, buildWhatsAppUrl } from '../data/servicesData';

const CATEGORIES = ['All', 'Haldi & Mehendi', 'Entry & Effects', 'Stage & Home', 'Jaimala & Poster'];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="border-t border-[#D4AF37]/15 py-16 sm:py-20">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#250912] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F6E29B]">
              <Camera className="h-3.5 w-3.5 text-[#D4AF37]" />
              Portfolio & Real Work
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-[#FFF7E6] sm:text-5xl">
              Our Decoration <span className="gold-gradient-text">Gallery</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#EADBC4]/80 sm:text-base">
              Explore our actual Haldi, Stage, Home Draping, Mirror Entry, and Jaimala setups. Tap any photo to inspect or book that exact look.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#18060B] shadow-md'
                    : 'border border-[#D4AF37]/25 bg-[#1C0910] text-[#EADBC4]/85 hover:border-[#D4AF37]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="gold-border-glow group relative overflow-hidden rounded-2xl bg-[#1A080E] text-left transition hover:border-[#D4AF37]/70"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#120609]/95 via-[#120609]/25 to-transparent opacity-90 transition group-hover:opacity-100" />
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-[#F6E29B] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="inline-block rounded-md bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F6E29B]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#FFF7E6]">{item.title}</h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#EADBC4]/80">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="gold-border-glow relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#1A080E]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-[#D4AF37] hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-[62vh] w-full overflow-hidden bg-black">
              <Image
                src={selectedItem.image}
                alt={`${selectedItem.title} — ${selectedItem.caption}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="text-xs font-semibold text-[#D4AF37]">{selectedItem.category}</div>
                <h3 className="font-display text-2xl font-bold text-[#FFF7E6]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-xs text-[#EADBC4]/80 sm:text-sm">{selectedItem.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Lucky Decoration! Mujhe "${selectedItem.title}" jaisa decoration book karna hai. Rate & details share karein.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-[#062411] shadow-md transition hover:brightness-110 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book This Look
                </a>
                <a
                  href={BRAND_INFO.primaryTelHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-[#2C0B15] px-4 py-2.5 text-xs font-bold text-[#F6E29B] sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
