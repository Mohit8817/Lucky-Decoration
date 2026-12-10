import React from 'react';
import Image from 'next/image';
import { MessageCircle, Phone, Check, Sparkles } from 'lucide-react';
import { BRAND_INFO, SERVICES, buildWhatsAppUrl } from '../data/servicesData';

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#D4AF37]/15 py-16 sm:py-20"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#250912] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F6E29B]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Our Signature Services
          </div>
          <h2
            id="services-heading"
            className="mt-4 font-display text-3xl font-bold text-[#FFF7E6] sm:text-5xl"
          >
            Every Function Styled to <span className="gold-gradient-text">Perfection</span>
          </h2>
          <p className="mt-3 text-sm text-[#EADBC4]/80 sm:text-base">
            Tap <strong>Book on WhatsApp</strong> or <strong>Call Now</strong> on any service below for instant pricing and date availability.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="gold-border-glow group flex flex-col overflow-hidden rounded-3xl bg-[#1A080E] transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.title} (${service.hindiTitle}) by Lucky Decoration Bangarmau, Unnao`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A080E] via-transparent to-black/20" />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#D4AF37]/40 bg-[#120609]/85 px-3 py-1 text-[11px] font-semibold text-[#F6E29B] backdrop-blur-sm">
                  {service.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="text-xs font-semibold text-[#D4AF37]">{service.hindiTitle}</div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#FFF7E6]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E6D5B8]/80">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#D4AF37]/15 pt-4 text-xs text-[#F5E7CE]/90">
                  {service.highlights.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Direct Lead Actions on Every Card */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 pt-2">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-extrabold text-[#062411] shadow-md transition hover:brightness-110 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    WhatsApp
                  </a>
                  <a
                    href={BRAND_INFO.primaryTelHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/45 bg-[#2B0B15] px-3 py-2.5 text-xs font-bold text-[#F6E29B] transition hover:bg-[#3F101E] sm:text-sm"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    Call Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
