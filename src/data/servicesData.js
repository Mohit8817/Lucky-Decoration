import brandPoster from '../assets/brand-poster.jpg';
import haldiSetup1 from '../assets/haldi-setup-1.jpg';
import haldiSetup2 from '../assets/haldi-setup-2.jpg';
import haldiSetup3 from '../assets/haldi-setup-3.jpg';
import houseDecoration from '../assets/house-decoration.jpg';
import iceFogService from '../assets/ice-fog-service.jpg';
import jaimalaPair from '../assets/jaimala-pair.jpg';
import jaimalaSingle from '../assets/jaimala-single.jpg';
import mirrorEntry from '../assets/mirror-entry.jpg';
import skyPyroService from '../assets/sky-pyro-service.jpg';
import weddingStageReal from '../assets/wedding-stage-real.jpg';

export const BRAND_INFO = {
  name: 'Lucky Decoration',
  shortLogo: 'LD',
  tagline: 'Make Your Event More Special...',
  primaryPhoneDisplay: '+91 63947 92850',
  primaryPhoneRaw: '6394792850',
  primaryTelHref: 'tel:+916394792850',
  secondaryPhoneDisplay: '+91 99560 27467',
  secondaryPhoneRaw: '9956027467',
  secondaryTelHref: 'tel:+919956027467',
  whatsappNumber: '916394792850',
  secondaryWhatsappNumber: '919956027467',
  addressHindi: 'विजय साइकिल स्टोर, ओल्ड पुलिस थाना, बेहटा मुजावर, बांगरमऊ, उन्नाव',
  addressEnglish: 'Vijay Cycle Store, Old Police Thana, Behta Mujawar, Bangarmau, Unnao (U.P.)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Behta+Mujawar+Bangarmau+Unnao+Uttar+Pradesh',
};

export function buildWhatsAppUrl(customMessage, phoneNumber = BRAND_INFO.whatsappNumber) {
  const defaultMsg =
    'Namaste Lucky Decoration! I would like to inquire about event decoration booking and packages.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${phoneNumber}?text=${text}`;
}

export const HERO_SLIDES = [
  {
    id: 'mirror-hero',
    title: 'Royal Mirror Entry',
    subtitle: 'Floral arches, chandeliers & reflective aisle walkway',
    image: mirrorEntry,
    badge: 'Trending Entry',
  },
  {
    id: 'stage-hero',
    title: 'Grand Wedding Stage',
    subtitle: 'Custom floral mandap & Varmala stage decoration',
    image: weddingStageReal,
    badge: 'Real Event Work',
  },
  {
    id: 'haldi-hero',
    title: 'Haldi & Mehendi Setup',
    subtitle: 'Vibrant marigold backdrops, umbrellas & golden chowki',
    image: haldiSetup1,
    badge: 'Real Event Work',
  },
  {
    id: 'fog-hero',
    title: 'Ice Fog & Matka Entry',
    subtitle: 'Dreamy cloud-walk entry with royal brass matkas',
    image: iceFogService,
    badge: 'Special Effect',
  },
  {
    id: 'pyro-hero',
    title: 'Sky Pyro & Cold Fireworks',
    subtitle: 'Aerial fireworks & synchronized cold spark fountains',
    image: skyPyroService,
    badge: 'Grand Celebration',
  },
];

export const SERVICES = [
  {
    id: 'haldi-mehendi',
    title: 'Haldi & Mehendi Decoration',
    hindiTitle: 'हल्दी और मेहंदी डेकोरेशन',
    badge: 'Most Booked',
    image: haldiSetup1,
    description:
      'Vibrant yellow-green backdrops, palm-leaf & marigold floral frames, traditional umbrellas, golden urli tub & seating chowki setups for joyful daytime ceremonies.',
    highlights: ['Custom Haldi Backdrop & Props', 'Golden Urli & Chowki Setup', 'Marigold & Umbrella Theme'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Haldi & Mehendi Decoration ke liye booking & rate jaankari chahiye.',
  },
  {
    id: 'mirror-entry',
    title: 'Mirror Entry for Wedding',
    hindiTitle: 'रॉयल मिरर एंट्री',
    badge: 'Luxury Entry',
    image: mirrorEntry,
    description:
      'Turn the bride & groom entry into a royal moment with reflective mirror walkway panels, lush white-rose arches, warm fairy lights, and crystal chandeliers.',
    highlights: ['Full Reflective Mirror Aisle', 'Floral Arch Tunnel & Lights', 'Grand Dulha-Dulhan Entry'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Wedding Mirror Entry decoration book karni hai. Please details share karein.',
  },
  {
    id: 'ice-fog',
    title: 'Ice Fog & Matka Entry',
    hindiTitle: 'आइस फॉग एवं मटका एंट्री',
    badge: 'Dreamy Effect',
    image: iceFogService,
    description:
      'Create a magical cloud-walking experience with royal brass matkas overflowing with thick, safe low-lying dry-ice fog along your Varmala & entry path.',
    highlights: ['Low-Lying Cloud Fog Effect', 'Decorated Brass Matka Pots', 'Smokeless & Indoor Safe'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Ice Fog & Matka Entry ke rates aur availability jaanni hai.',
  },
  {
    id: 'sky-pyro',
    title: 'Sky Pyro & Fireworks',
    hindiTitle: 'स्काई पायरो (आसमान में आतिशबाजी)',
    badge: 'Showstopper',
    image: skyPyroService,
    description:
      'Light up the night sky during Baraat, entry, and Varmala with dazzling aerial sky shots and synchronized golden cold-spark pyro fountains.',
    highlights: ['Aerial Sky Shots & Crackers', 'Cold Spark Fountain Guns', 'Timed with Varmala & Entry'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Sky Pyro & Cold Fireworks booking ke liye rate batayein.',
  },
  {
    id: 'wedding-stage',
    title: 'Wedding Stage & Jaimala',
    hindiTitle: 'शादी स्टेज एवं जयमाला डेकोरेशन',
    badge: 'Custom Design',
    image: weddingStageReal,
    description:
      'Elegant Varmala stages, floral ring backdrops, LED uplighting, red carpet, and handcrafted fresh rose-pearl Jaimala garlands tailored to your theme.',
    highlights: ['Floral Varmala Stage & Carpet', 'Fresh Rose & Pearl Jaimala', 'Warm LED & Spotlight Setup'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Wedding Stage & Jaimala Decoration ke liye quote chahiye.',
  },
  {
    id: 'house-venue',
    title: 'Wedding & Home Decoration',
    hindiTitle: 'शादी समारोह एवं घर की डेकोरेशन',
    badge: 'Full Venue',
    image: houseDecoration,
    description:
      'Complete house facade draping, entrance floral gates, tent & pandal styling, and festive lighting so your entire home looks celebration-ready.',
    highlights: ['Multi-Story House Draping', 'Floral Main Gate & Pandal', 'Complete Shadi Venue Styling'],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Ghar aur Wedding Venue Decoration ki complete booking karni hai.',
  },
];

export const COMBO_PACKAGES = [
  {
    id: 'haldi-combo',
    name: 'Haldi & Mehendi Special',
    hindiName: 'हल्दी-मेहंदी स्पेशल पैकेज',
    tag: 'Pre-Wedding Hit',
    features: [
      'Designer Haldi / Mehendi floral backdrop',
      'Golden bath platter, chowki & umbrellas',
      'Marigold garlands & decorative dreamcatchers',
      'Home entrance & sitting drape setup',
    ],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Haldi & Mehendi Special Package ka price aur availability jaanni hai.',
  },
  {
    id: 'royal-entry-combo',
    name: 'Royal Entry Dhamaka',
    hindiName: 'रॉयल एंट्री कॉम्बो (सबसे ज़्यादा पसंद)',
    tag: 'Best Seller',
    featured: true,
    features: [
      'Grand Mirror Entry walkway with floral arches',
      'Ice Fog Matka cloud effect along the aisle',
      'Cold Pyro fountains + Sky Pyro fireworks',
      'Coordinated lighting & entry timing support',
    ],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Royal Entry Dhamaka Combo (Mirror Entry + Ice Fog + Sky Pyro) book karna hai. Please rate share karein.',
  },
  {
    id: 'complete-shadi-combo',
    name: 'Complete Wedding Package',
    hindiName: 'कम्पलीट शादी डेकोरेशन पैकेज',
    tag: 'All-in-One',
    features: [
      'Grand Wedding Varmala Stage & Red Carpet',
      'Home exterior & main gate floral decoration',
      'Fresh Rose & Pearl Jaimala garlands',
      'Optional Mirror Entry, Ice Fog & Sky Pyro add-on',
    ],
    whatsappMsg:
      'Namaste Lucky Decoration! Mujhe Complete Wedding Decoration Package ke liye baat karni hai.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g-stage',
    title: 'Floral Ring Wedding Stage',
    category: 'Stage & Home',
    image: weddingStageReal,
    caption: 'Real work — Red, yellow & pink floral circular backdrop with warm uplighting',
  },
  {
    id: 'g-mirror',
    title: 'Royal Mirror Entry Tunnel',
    category: 'Entry & Effects',
    image: mirrorEntry,
    caption: 'Reflective mirror aisle with white floral arches and crystal chandeliers',
  },
  {
    id: 'g-haldi-1',
    title: 'Haldi Palm-Leaf & Umbrella Backdrop',
    category: 'Haldi & Mehendi',
    image: haldiSetup1,
    caption: 'Real work — Criss-cross green palm drapes, golden tub & colorful umbrellas',
  },
  {
    id: 'g-haldi-2',
    title: 'Traditional Haldi & Swastik Chowki',
    category: 'Haldi & Mehendi',
    image: haldiSetup2,
    caption: 'Real work — White floral border, sunflowers, golden kalash & brass chowki',
  },
  {
    id: 'g-haldi-3',
    title: 'Haldi Marigold & Kite Props Setup',
    category: 'Haldi & Mehendi',
    image: haldiSetup3,
    caption: 'Real work — Yellow & green drapes with marigold strings & Haldi centerpiece',
  },
  {
    id: 'g-house',
    title: 'Complete Home Facade Draping',
    category: 'Stage & Home',
    image: houseDecoration,
    caption: 'Real work — Multi-story house colorful satin drapes, floral hearts & door toran',
  },
  {
    id: 'g-icefog',
    title: 'Royal Brass Matka Ice Fog Entry',
    category: 'Entry & Effects',
    image: iceFogService,
    caption: 'Thick low-lying dry-ice fog overflowing from marigold-adorned brass matkas',
  },
  {
    id: 'g-pyro',
    title: 'Sky Pyro & Cold Spark Fountains',
    category: 'Entry & Effects',
    image: skyPyroService,
    caption: 'Synchronized cold pyro fountains & aerial sky fireworks for grand entries',
  },
  {
    id: 'g-jaimala-1',
    title: 'Handcrafted Rose & Pearl Jaimala',
    category: 'Jaimala & Poster',
    image: jaimalaPair,
    caption: 'Real work — Fresh red rose & white chrysanthemum Varmala pair with pearl strings',
  },
  {
    id: 'g-jaimala-2',
    title: 'Premium Velvet Rose Garland',
    category: 'Jaimala & Poster',
    image: jaimalaSingle,
    caption: 'Real work — Dense red & white floral garland crafted for wedding ceremonies',
  },
  {
    id: 'g-poster',
    title: 'Lucky Decoration Official Brochure',
    category: 'Jaimala & Poster',
    image: brandPoster,
    caption: 'Lucky Decoration — Behta Mujawar, Bangarmau, Unnao | 6394792850, 9956027467',
  },
];
