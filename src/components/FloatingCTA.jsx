import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/servicesData';

export default function FloatingCTA() {
  return (
    <>
      {/* Desktop Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <a
          href={BRAND_INFO.primaryTelHref}
          className="flex items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#2A0914]/95 px-5 py-3 text-sm font-bold text-[#FFF1C1] shadow-2xl backdrop-blur-md transition hover:scale-105 hover:border-[#F6E29B]"
        >
          <Phone className="h-4 w-4 text-[#D4AF37]" />
          Call {BRAND_INFO.primaryPhoneRaw}
        </a>
        <a
          href={buildWhatsAppUrl(
            'Namaste Lucky Decoration! Mujhe wedding / event decoration booking ke liye details chahiye.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-pulse flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#062411] shadow-2xl transition hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp Chat
        </a>
      </div>

      {/* Mobile Sticky Bottom Lead Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#D4AF37]/30 bg-[#14060A]/95 p-2.5 gap-2.5 backdrop-blur-md md:hidden">
        <a
          href={BRAND_INFO.primaryTelHref}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#320C18] py-3 text-sm font-extrabold text-[#FFF1C1]"
        >
          <Phone className="h-4 w-4 text-[#D4AF37]" />
          Call Now
        </a>
        <a
          href={buildWhatsAppUrl(
            'Namaste Lucky Decoration! Mujhe wedding / event decoration booking ke liye details chahiye.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-extrabold text-[#062411]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
