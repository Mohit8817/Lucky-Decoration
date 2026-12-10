import React from 'react';
import { Phone, MessageCircle, MapPin, ExternalLink, Crown, Clock } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/servicesData';

export default function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-[#D4AF37]/20 bg-[#0D0407] pb-24 pt-16 sm:pb-14">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="gold-border-glow overflow-hidden rounded-3xl bg-gradient-to-br from-[#290A14] via-[#19070D] to-[#120509] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#3B0D1B]">
                  <Crown className="h-6 w-6 text-[#F6E29B]" />
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold gold-gradient-text sm:text-4xl">
                    {BRAND_INFO.name}
                  </h2>
                  <p className="text-xs font-medium text-[#EADBC4]/80 sm:text-sm">
                    {BRAND_INFO.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#EADBC4]/85 sm:text-base">
                Visit our shop or call/WhatsApp directly for Haldi Mehendi Decoration, Mirror Entry, Ice Fog Matka, Sky Pyro, Wedding Stage, Jaimala, and Complete House Decoration in Bangarmau, Unnao & surrounding areas.
              </p>

              {/* Address Block */}
              <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#120609]/80 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      Shop & Booking Office Address
                    </div>
                    <p className="mt-1 text-base font-semibold text-[#FFF7E6]">
                      {BRAND_INFO.addressHindi}
                    </p>
                    <p className="mt-0.5 text-xs text-[#EADBC4]/75 sm:text-sm">
                      {BRAND_INFO.addressEnglish}
                    </p>
                    <a
                      href={BRAND_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#F6E29B] hover:underline"
                    >
                      Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Direct Call & WhatsApp Box */}
            <div className="space-y-3.5 lg:col-span-5">
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#120609]/85 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  <Clock className="h-3.5 w-3.5" />
                  Call or WhatsApp Anytime (7 Days Open)
                </div>

                <div className="mt-4 space-y-3">
                  <a
                    href={BRAND_INFO.primaryTelHref}
                    className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#280A14] px-4 py-3 transition hover:border-[#F6E29B]"
                  >
                    <span className="flex items-center gap-2.5 font-bold text-[#FFF7E6]">
                      <Phone className="h-4 w-4 text-[#D4AF37]" />
                      {BRAND_INFO.primaryPhoneDisplay}
                    </span>
                    <span className="text-xs font-bold text-[#F6E29B]">Call Now →</span>
                  </a>

                  <a
                    href={BRAND_INFO.secondaryTelHref}
                    className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#280A14] px-4 py-3 transition hover:border-[#F6E29B]"
                  >
                    <span className="flex items-center gap-2.5 font-bold text-[#FFF7E6]">
                      <Phone className="h-4 w-4 text-[#D4AF37]" />
                      {BRAND_INFO.secondaryPhoneDisplay}
                    </span>
                    <span className="text-xs font-bold text-[#F6E29B]">Call Now →</span>
                  </a>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    'Namaste Lucky Decoration! Mujhe decoration booking ke liye baat karni hai.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#062411] shadow-lg shadow-[#25D366]/20 transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-6 text-xs text-[#EADBC4]/60 sm:flex-row">
          <div>
            © {new Date().getFullYear()} <strong className="text-[#F6E29B]">{BRAND_INFO.name}</strong>. All rights reserved.
          </div>
          <div>
            Haldi Mehendi • Mirror Entry • Ice Fog • Sky Pyro • Wedding Stage • Home Decoration
          </div>
        </div>
      </div>
    </footer>
  );
}
