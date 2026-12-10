import { HelpCircle, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/servicesData';

const FAQS = [
  {
    q: 'What decoration services does Lucky Decoration provide?',
    a: 'We provide complete Haldi & Mehendi Decoration, Royal Mirror Entry, Ice Fog & Matka Entry, Sky Pyro & Cold Fireworks, Wedding Varmala Stage, fresh Rose-Pearl Jaimala, and complete Home & Venue Decoration.',
  },
  {
    q: 'How can I book directly and get package prices?',
    a: 'Simply tap WhatsApp or Call (+91 63947 92850 / +91 99560 27467) anywhere on this page, or use our Quick Quote Builder to send your event date and services directly to our WhatsApp.',
  },
  {
    q: 'Are Ice Fog Matka & Cold Pyro safe for indoor banquet halls?',
    a: 'Yes! Our dry-ice low-lying fog and smokeless cold-spark pyro fountains are safe for indoor halls, mandaps, and outdoor wedding lawns.',
  },
  {
    q: 'Which areas around Bangarmau & Unnao do you serve?',
    a: 'Based at Behta Mujawar, Bangarmau (Unnao), we cover Bangarmau, Unnao, Safipur, Bilgram, Mallawan, Kannauj, Sandila, and nearby villages and guest houses.',
  },
];

const SERVICE_AREAS = [
  'Behta Mujawar',
  'Bangarmau',
  'Unnao',
  'Safipur',
  'Bilgram',
  'Kannauj',
  'Mallawan',
  'Sandila',
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#D4AF37]/15 bg-[#16070B] py-16 sm:py-20"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Service Areas + Direct CTA */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#250912] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F6E29B]">
              <HelpCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
              Service Areas & FAQs
            </div>
            <h2
              id="faq-heading"
              className="mt-4 font-display text-3xl font-bold text-[#FFF7E6] sm:text-5xl"
            >
              Common Questions & <span className="gold-gradient-text">Coverage</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#EADBC4]/80 sm:text-base">
              Trusted wedding & event decorators serving families across Bangarmau, Unnao and nearby regions with timely setup and transparent pricing.
            </p>

            <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#1D0A10] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                <MapPin className="h-4 w-4" />
                Areas We Serve
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[#D4AF37]/25 bg-[#120609] px-3 py-1.5 text-xs font-semibold text-[#FFF4DC]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Namaste Lucky Decoration! Mujhe apne area me decoration booking availability check karni hai.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-[#062411] transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Check Date on WhatsApp
                </a>
                <a
                  href={BRAND_INFO.primaryTelHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#2C0B15] px-4 py-2.5 text-xs font-bold text-[#F6E29B]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  Call {BRAND_INFO.primaryPhoneRaw}
                </a>
              </div>
            </div>
          </div>

          {/* Right: FAQ Accordion/Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FAQS.map((item) => (
              <article
                key={item.q}
                className="gold-border-glow rounded-2xl bg-[#1D0A10] p-5 sm:p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#FFF7E6]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E6D5B8]/80">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
