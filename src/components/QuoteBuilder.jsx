'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, Calendar, MapPin, User, CheckCircle2, Sparkles } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/servicesData';

const SERVICE_OPTIONS = [
  'Haldi & Mehendi Decoration',
  'Mirror Entry for Wedding',
  'Ice Fog & Matka Entry',
  'Sky Pyro & Cold Fireworks',
  'Wedding Stage & Jaimala',
  'Home & Full Venue Decoration',
];

export default function QuoteBuilder() {
  const [name, setName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedServices, setSelectedServices] = useState([
    'Mirror Entry for Wedding',
    'Ice Fog & Matka Entry',
  ]);

  const toggleService = (serviceName) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const lines = [
      'Namaste Lucky Decoration! Mujhe event booking ke liye quote chahiye:',
      '',
      `👤 Name: ${name.trim() || 'Not specified'}`,
      `📅 Event Date: ${eventDate || 'Flexible / To be discussed'}`,
      `📍 Venue / Location: ${location.trim() || 'Bangarmau / Unnao area'}`,
      `✨ Selected Services: ${
        selectedServices.length > 0 ? selectedServices.join(', ') : 'Complete Decoration Inquiry'
      }`,
      notes.trim() ? `📝 Notes: ${notes.trim()}` : null,
      '',
      'Please share package rates & availability.',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="border-t border-[#D4AF37]/15 bg-[#17070C] py-16 sm:py-20">
      <div className="grid w-full gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        {/* Left Persuasive Call-First Column */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#0C2615] px-3.5 py-1 text-xs font-semibold text-[#6EEB9B]">
            <Sparkles className="h-3.5 w-3.5" />
            Direct Lead & Instant Booking
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#FFF7E6] sm:text-5xl">
            Get Instant Quote on <span className="text-[#25D366]">WhatsApp</span> or{' '}
            <span className="gold-gradient-text">Call</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#EADBC4]/85 sm:text-base">
            Select the services you need and send your details directly to our WhatsApp — or call us right now for immediate date confirmation and best package pricing.
          </p>

          {/* Direct Call Cards */}
          <div className="mt-6 space-y-3">
            <a
              href={BRAND_INFO.primaryTelHref}
              className="gold-border-glow flex items-center justify-between rounded-2xl bg-[#240B13] p-4 transition hover:border-[#D4AF37]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F6E29B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4AF37]">Primary Booking Line</div>
                  <div className="text-lg font-extrabold tracking-wide text-[#FFF7E6]">
                    {BRAND_INFO.primaryPhoneDisplay}
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-extrabold text-[#19070C]">
                Call Now
              </span>
            </a>

            <a
              href={BRAND_INFO.secondaryTelHref}
              className="gold-border-glow flex items-center justify-between rounded-2xl bg-[#240B13] p-4 transition hover:border-[#D4AF37]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F6E29B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4AF37]">Alternate Booking Line</div>
                  <div className="text-lg font-extrabold tracking-wide text-[#FFF7E6]">
                    {BRAND_INFO.secondaryPhoneDisplay}
                  </div>
                </div>
              </div>
              <span className="rounded-lg border border-[#D4AF37]/50 px-3 py-1.5 text-xs font-bold text-[#F6E29B]">
                Tap to Call
              </span>
            </a>
          </div>
        </div>

        {/* Right Interactive WhatsApp Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmitWhatsApp}
            className="gold-border-glow rounded-3xl bg-[#1E0A11] p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold text-[#FFF7E6] sm:text-3xl">
              Quick WhatsApp Booking Form
            </h3>
            <p className="mt-1 text-xs text-[#EADBC4]/75 sm:text-sm">
              Choose your services below — clicking submit opens WhatsApp with your pre-filled inquiry.
            </p>

            {/* Service Chips */}
            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Select Decoration Services
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const selected = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        selected
                          ? 'border-[#25D366] bg-[#25D366]/15 text-[#8CF5B1]'
                          : 'border-[#D4AF37]/25 bg-[#14060A] text-[#EADBC4]/80 hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${selected ? 'text-[#25D366]' : 'text-[#D4AF37]/40'}`}
                      />
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#F5E1A4]">
                  <User className="h-3.5 w-3.5 text-[#D4AF37]" /> Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Verma"
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#120609] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#F5E1A4]">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> Event Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#120609] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#F5E1A4]">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" /> Event Venue / Village / City
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bangarmau, Unnao / Guest House Name"
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#120609] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#F5E1A4]">
                Special Requirement (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific theme, guest count, or combo request..."
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#120609] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#062411] shadow-lg shadow-[#25D366]/20 transition hover:brightness-110 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Send Booking Inquiry on WhatsApp
              </button>
              <a
                href={BRAND_INFO.primaryTelHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/50 bg-[#2C0B15] px-5 py-3.5 text-sm font-bold text-[#FFF1C1] transition hover:bg-[#3F101E]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                Direct Call
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
