import React from 'react';
import { MessageCircle, Phone, Check, Crown } from 'lucide-react';
import { BRAND_INFO, COMBO_PACKAGES, buildWhatsAppUrl } from '../data/servicesData';

export default function PackagesSection() {
  return (
    <section id="packages" className="border-t border-[#D4AF37]/15 py-16 sm:py-20">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#250912] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F6E29B]">
            <Crown className="h-3.5 w-3.5 text-[#D4AF37]" />
            Popular Combo Deals
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#FFF7E6] sm:text-5xl">
            Curated Event <span className="gold-gradient-text">Packages</span>
          </h2>
          <p className="mt-3 text-sm text-[#EADBC4]/80 sm:text-base">
            Save more by bundling Haldi, Entry Effects, Stage & Home Decoration. Ask for custom rates directly on WhatsApp or Call.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {COMBO_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-7 transition ${
                pkg.featured
                  ? 'border-2 border-[#D4AF37] bg-gradient-to-b from-[#330C18] to-[#19070D] shadow-2xl shadow-[#D4AF37]/15'
                  : 'gold-border-glow bg-[#1A080E]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    pkg.featured
                      ? 'bg-[#D4AF37] text-[#1A070D]'
                      : 'border border-[#D4AF37]/30 bg-[#260B14] text-[#F6E29B]'
                  }`}
                >
                  {pkg.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#FFF7E6] sm:text-3xl">
                {pkg.name}
              </h3>
              <div className="mt-0.5 text-xs font-medium text-[#D4AF37]">{pkg.hindiName}</div>

              <ul className="mt-6 flex-1 space-y-3 border-t border-[#D4AF37]/15 pt-5 text-sm text-[#EFE3CE]/90">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(pkg.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-[#062411] shadow-md transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Get Price on WhatsApp
                </a>
                <a
                  href={BRAND_INFO.primaryTelHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#260B14] px-4 py-2.5 text-xs font-bold text-[#F6E29B] transition hover:bg-[#3A101E]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Call {BRAND_INFO.primaryPhoneRaw}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
