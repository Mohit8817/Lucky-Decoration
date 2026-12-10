'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
} from 'lucide-react';
import { BRAND_INFO, HERO_SLIDES, buildWhatsAppUrl } from '../data/servicesData';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12">
      <div className="grid w-full items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Content — Conversion First */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#2A0A14]/80 px-3.5 py-1.5 text-xs font-semibold text-[#F6E29B]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Bangarmau, Unnao & Nearby Areas • Direct Booking Open</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#FFF8EC] sm:text-5xl lg:text-6xl">
            Royal Wedding & Event{' '}
            <span className="gold-gradient-text">Decoration Services</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#EADBC4]/85 sm:text-lg">
            Make your celebration unforgettable with{' '}
            <strong className="text-[#F6E29B]">Lucky Decoration</strong> — specialists in{' '}
            <span className="text-white font-medium">
              Haldi & Mehendi Decor, Mirror Entry, Ice Fog Matka, Sky Pyro, Wedding Stage & Home Decoration
            </span>.
          </p>

          {/* Service Quick Tags */}
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[#F5E1A4]/90">
            {[
              'Haldi & Mehendi',
              'Mirror Entry',
              'Ice Fog Matka',
              'Sky Pyro',
              'Wedding Stage',
              'Home Decoration',
            ].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 bg-[#1F0A11] px-2.5 py-1"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                {tag}
              </span>
            ))}
          </div>

          {/* Primary Lead Generation CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(
                'Namaste Lucky Decoration! Mujhe apne function ke liye decoration booking aur package rates jaanne hain.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-pulse inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-[#062411] shadow-xl shadow-[#25D366]/25 transition hover:scale-[1.02] hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp for Booking
            </a>

            <a
              href={BRAND_INFO.primaryTelHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#4A0E1E] to-[#2C0812] px-6 py-4 text-base font-bold text-[#FFF1C1] shadow-lg transition hover:border-[#F6E29B] hover:brightness-110"
            >
              <Phone className="h-5 w-5 text-[#F6E29B]" />
              Call {BRAND_INFO.primaryPhoneRaw}
            </a>
          </div>

          {/* Secondary Number + Address Strip */}
          <div className="mt-6 grid gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#1B090F]/90 p-4 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                Direct Booking Numbers
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-[#FFF4DC]">
                <a href={BRAND_INFO.primaryTelHref} className="hover:text-[#D4AF37]">
                  📞 {BRAND_INFO.primaryPhoneRaw}
                </a>
                <span className="text-[#D4AF37]/40">|</span>
                <a href={BRAND_INFO.secondaryTelHref} className="hover:text-[#D4AF37]">
                  📞 {BRAND_INFO.secondaryPhoneRaw}
                </a>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                Office Address
              </div>
              <div className="mt-1 flex items-start gap-1.5 text-xs leading-snug text-[#EADBC4]/90">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>{BRAND_INFO.addressHindi}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4 text-xs text-[#E6D5B8]/70">
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F6E29B] hover:underline"
            >
              Build Custom Quote in 30 Seconds <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Showcase — Interactive Real Work Slider */}
        <div className="lg:col-span-6">
          <div className="gold-border-glow relative overflow-hidden rounded-3xl bg-[#1D0A10] p-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src={current.image}
                alt={`${current.title} — Lucky Decoration Bangarmau, Unnao`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120609] via-[#120609]/20 to-transparent" />

              {/* Top Badge */}
              <div className="absolute left-4 top-4 rounded-full border border-[#D4AF37]/40 bg-[#120609]/80 px-3 py-1 text-xs font-semibold text-[#F6E29B] backdrop-blur-sm">
                {current.badge}
              </div>

              {/* Prev / Next Controls */}
              <div className="absolute right-4 top-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition hover:bg-[#D4AF37] hover:text-black"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition hover:bg-[#D4AF37] hover:text-black"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#FFF7E6] sm:text-3xl">
                    {current.title}
                  </h2>
                  <p className="text-xs text-[#EBDCC3]/90 sm:text-sm">{current.subtitle}</p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Lucky Decoration! Mujhe "${current.title}" book karne ke liye details chahiye.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#062411] shadow-md transition hover:brightness-110"
                >
                  Book This
                </a>
              </div>
            </div>

            {/* Thumbnail Pills */}
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`group relative overflow-hidden rounded-xl border transition ${
                    idx === activeSlide
                      ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="relative h-12 w-full sm:h-14">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
