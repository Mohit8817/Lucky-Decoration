import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Menu, X, Crown } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/servicesData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#packages' },
    { label: 'Our Work', href: '#gallery' },
    { label: 'Quick Quote', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#120609]/90 backdrop-blur-md">
      {/* Top Quick Lead Strip */}
      <div className="border-b border-[#D4AF37]/15 bg-[#2A0812] px-4 py-1.5 text-xs text-[#F5E1A4]">
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
            <span className="truncate">{BRAND_INFO.addressEnglish}</span>
          </div>
          <div className="flex items-center gap-3 font-semibold">
            <a
              href={BRAND_INFO.primaryTelHref}
              className="inline-flex items-center gap-1 text-[#FFF1C1] transition hover:text-[#D4AF37]"
            >
              <Phone className="h-3 w-3 text-[#D4AF37]" />
              {BRAND_INFO.primaryPhoneRaw}
            </a>
            <span className="text-[#D4AF37]/40">|</span>
            <a
              href={BRAND_INFO.secondaryTelHref}
              className="inline-flex items-center gap-1 text-[#FFF1C1] transition hover:text-[#D4AF37]"
            >
              {BRAND_INFO.secondaryPhoneRaw}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#5B1226] to-[#24060E] shadow-lg shadow-[#D4AF37]/10">
            <Crown className="h-5 w-5 text-[#F6E29B]" />
          </div>
          <div>
            <div className="font-display text-2xl font-bold leading-none tracking-wide gold-gradient-text">
              {BRAND_INFO.name}
            </div>
            <div className="text-[11px] font-medium tracking-wider text-[#E6D5B8]/75">
              {BRAND_INFO.tagline}
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F3E7D3]/85 transition hover:text-[#F6E29B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Direct Lead CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={BRAND_INFO.primaryTelHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2C0B15] px-4 py-2 text-sm font-semibold text-[#F6E29B] transition hover:border-[#D4AF37] hover:bg-[#3F101E]"
          >
            <Phone className="h-4 w-4 text-[#D4AF37]" />
            Call Now
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-[#072110] shadow-lg shadow-[#25D366]/25 transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg border border-[#D4AF37]/30 p-2 text-[#F6E29B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/15 bg-[#19080E] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#FAF3E8]/90 hover:bg-[#2E0D17]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={BRAND_INFO.primaryTelHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#2C0B15] py-2.5 text-sm font-semibold text-[#F6E29B]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-sm font-bold text-[#072110]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
