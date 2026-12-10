import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { BRAND_INFO } from '../data/servicesData';
import weddingStageReal from '../assets/wedding-stage-real.jpg';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lucky-decoration.onrender.com';

export const viewport = {
  themeColor: '#120609',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lucky Decoration | Haldi Mehendi, Mirror Entry, Ice Fog, Sky Pyro & Wedding Stage in Bangarmau, Unnao',
    template: '%s | Lucky Decoration',
  },
  description:
    'Book Lucky Decoration in Behta Mujawar, Bangarmau, Unnao for Haldi & Mehendi Decoration, Mirror Entry, Ice Fog Matka, Sky Pyro Fireworks, Wedding Stage, Jaimala & Home Decoration. Call +91 63947 92850 or +91 99560 27467 for instant WhatsApp booking.',
  keywords: [
    'Lucky Decoration',
    'Lucky Decoration Bangarmau',
    'Lucky Decoration Unnao',
    'Haldi Mehendi Decoration Bangarmau',
    'Mirror Entry for Wedding Unnao',
    'Ice Fog Matka Entry',
    'Sky Pyro Fireworks Wedding',
    'Wedding Stage Decoration Bangarmau',
    'Home Decoration Behta Mujawar',
    'Wedding Decorator Near Me Unnao',
    'Dulhan Entry Decoration',
    'Varmala Stage Decorator',
  ],
  authors: [{ name: BRAND_INFO.name }],
  creator: BRAND_INFO.name,
  publisher: BRAND_INFO.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: BRAND_INFO.name,
    title: 'Lucky Decoration — Wedding, Haldi, Mirror Entry, Ice Fog & Sky Pyro (Bangarmau, Unnao)',
    description:
      'Make Your Event More Special with Lucky Decoration. Haldi Mehendi, Mirror Entry, Ice Fog Matka, Sky Pyro, Wedding Stage & Home Decoration. Call 6394792850 / 9956027467.',
    images: [
      {
        url: weddingStageReal.src,
        width: 1200,
        height: 675,
        alt: 'Lucky Decoration Floral Wedding Stage Setup in Bangarmau, Unnao',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lucky Decoration | Wedding & Event Decoration Services in Bangarmau, Unnao',
    description:
      'Haldi Mehendi Decor, Mirror Entry, Ice Fog Matka, Sky Pyro, Wedding Stage & Home Decoration. Direct WhatsApp & Call Booking: 6394792850.',
    images: [weddingStageReal.src],
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND_INFO.name,
    description:
      'Wedding and event decoration specialists in Bangarmau, Unnao offering Haldi & Mehendi Decoration, Mirror Entry, Ice Fog Matka, Sky Pyro Fireworks, Wedding Stage, Jaimala, and Home Decoration.',
    url: siteUrl,
    telephone: ['+91-6394792850', '+91-9956027467'],
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Vijay Cycle Store, Old Police Thana, Behta Mujawar',
      addressLocality: 'Bangarmau',
      addressRegion: 'Unnao, Uttar Pradesh',
      addressCountry: 'IN',
    },
    areaServed: [
      'Bangarmau',
      'Behta Mujawar',
      'Unnao',
      'Safipur',
      'Bilgram',
      'Mallawan',
      'Kannauj',
      'Sandila',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '22:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding & Event Decoration Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Haldi & Mehendi Decoration' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mirror Entry for Wedding' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ice Fog & Matka Entry' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sky Pyro & Cold Fireworks' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Stage & Jaimala Decoration' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding & Home Decoration' } },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What decoration services does Lucky Decoration provide in Bangarmau & Unnao?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Lucky Decoration provides Haldi & Mehendi Decoration, Mirror Entry for Wedding, Ice Fog & Matka Entry, Sky Pyro & Cold Fireworks, Wedding Stage & Jaimala, and complete Home & Venue Decoration.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I book Lucky Decoration directly for my wedding date?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can book directly by calling +91 63947 92850 or +91 99560 27467, or by messaging on WhatsApp through our website quote builder for instant availability and rates.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Ice Fog Matka and Mirror Entry safe for indoor halls and lawns?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Our low-lying dry-ice fog and cold pyro fountains are completely safe for indoor banquet halls as well as outdoor wedding lawns and home ceremonies.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is Lucky Decoration located and which areas do you cover?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our booking office is located at Vijay Cycle Store, Old Police Thana, Behta Mujawar, Bangarmau, Unnao. We serve Bangarmau, Behta Mujawar, Unnao, Safipur, Bilgram, Kannauj, Mallawan, and nearby areas.',
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${devanagari.variable} scroll-smooth`}
    >
      <body className="bg-[#120609] text-[#FAF3E8] antialiased selection:bg-[#D4AF37] selection:text-[#1A070D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
