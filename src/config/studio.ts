/**
 * Centralized studio configuration.
 * Replace the demo values below with your client's real studio details.
 */

export const STUDIO_CONFIG = {
  brandName: 'Nail Atelier',
  wordmark: 'NAIL ATELIER',
  developerCredit: 'Axentra Technologies',
  tagline: 'Where Art Meets Your Fingertips.',
  email: 'hello@nailatelier-demo.example',
  phoneDisplay: '+91 98765 43210 (Demo)',
  phoneHref: '+919876543210',
  /** Digits only with country code — used for WhatsApp click-to-chat redirect */
  whatsappNumber: '919876543210',
  instagramHandle: '@nailatelier.demo',
  instagramUrl: 'https://www.instagram.com/nailatelier.demo',
  addressLine1: '418 Linen Quarter, Suite 2B',
  addressLine2: 'Mehrauli Art District, New Delhi 110030',
  addressNote: 'Demo studio location placeholder',
  mapsUrl: 'https://maps.google.com/?q=Mehrauli+New+Delhi',
  hours: [
    { days: 'Tuesday – Friday', time: '10:30 AM – 7:30 PM' },
    { days: 'Saturday – Sunday', time: '10:00 AM – 8:00 PM' },
    { days: 'Monday', time: 'By Private Appointment' },
  ],
  heroImage: '/src/assets/images/hero_nail_editorial_1798302741679.jpg',
  artistImage: '/src/assets/images/artist_studio_portrait_1798302741426.jpg',
  artistName: 'Elena Verma',
  artistRole: 'Founder & Lead Nail Artist',
} as const;

export type SwatchFinish =
  | 'sheer-nude'
  | 'gel-sculpt'
  | 'acrylic-almond'
  | 'custom-floral'
  | 'micro-french'
  | 'chrome-cat-eye'
  | 'refill-gloss'
  | 'spa-pedicure'
  | 'bridal-pearl'
  | 'minimal-line'
  | 'tortoise-espresso'
  | 'blush-velvet';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  finish: string;
  swatch: SwatchFinish;
  palette: [string, string, string];
  shapeLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'classic-manicure',
    index: '01',
    title: 'Classic Manicure',
    description:
      'Precision Russian-style cuticle care, custom nail shaping, nourishing botanical oil massage, and a mirror-gloss sheer or cream finish.',
    price: '₹1,200',
    duration: '45 min',
    finish: 'Sheer Ivory Gloss',
    swatch: 'sheer-nude',
    palette: ['#F2E6DD', '#E8D2C5', '#D2AEA3'],
    shapeLabel: 'Short Oval',
  },
  {
    id: 'gel-nail-extensions',
    index: '02',
    title: 'Gel Nail Extensions',
    description:
      'Feather-light soft-gel sculpted extensions tailored to your natural nail bed for durable, flexible length and effortless elegance.',
    price: '₹2,800',
    duration: '90 min',
    finish: 'Builder Blush Structure',
    swatch: 'gel-sculpt',
    palette: ['#F4E1E0', '#EBCFD0', '#C99F9A'],
    shapeLabel: 'Soft Almond',
  },
  {
    id: 'acrylic-nail-extensions',
    index: '03',
    title: 'Acrylic Nail Extensions',
    description:
      'Architectural acrylic sculpting with crisp apex balance, designed for bold silhouettes, crisp coffin tapers, and long-lasting strength.',
    price: '₹2,600',
    duration: '105 min',
    finish: 'Caramel Cocoa Sculpt',
    swatch: 'acrylic-almond',
    palette: ['#EAD9CC', '#C19A88', '#5C3F36'],
    shapeLabel: 'Tapered Almond',
  },
  {
    id: 'nail-art-custom-designs',
    index: '04',
    title: 'Nail Art & Custom Designs',
    description:
      'Hand-painted editorial motifs, fine gold leaf detailing, delicate 3D pearls, and bespoke bridal sets composed individually for every hand.',
    price: '₹1,800',
    duration: '75–120 min',
    finish: 'Bespoke Botanical Foil',
    swatch: 'custom-floral',
    palette: ['#F8F2EC', '#DFC0B6', '#8C635E'],
    shapeLabel: 'Custom Silhouette',
  },
  {
    id: 'french-nail-art',
    index: '05',
    title: 'French Nail Art',
    description:
      'Whisper-thin micro French tips, deep smile-line modern classics, and milky-ivory bridal variations with seamless hairline curvature.',
    price: '₹1,900',
    duration: '65 min',
    finish: 'Milky Micro Tip',
    swatch: 'micro-french',
    palette: ['#F6EFEA', '#EBDAD1', '#FFFFFF'],
    shapeLabel: 'Classic Almond',
  },
  {
    id: 'chrome-cat-eye-nails',
    index: '06',
    title: 'Chrome & Cat Eye Nails',
    description:
      'Luminous glazed pearl overlays and velvet magnetic cat-eye pigments sculpted with precision magnets for liquid golden-hour depth.',
    price: '₹2,400',
    duration: '80 min',
    finish: 'Rose Champagne Velvet',
    swatch: 'chrome-cat-eye',
    palette: ['#E9D0C6', '#B88D88', '#6B4943'],
    shapeLabel: 'Medium Almond',
  },
  {
    id: 'nail-refill-maintenance',
    index: '07',
    title: 'Nail Refill & Maintenance',
    description:
      'Careful rebalance of grown-out extensions, cuticle refinement, structural strength check, and fresh color or glossy top-coat renewal.',
    price: '₹1,600',
    duration: '60 min',
    finish: 'Porcelain Renewal',
    swatch: 'refill-gloss',
    palette: ['#F1E7DF', '#DFCCC0', '#B5948A'],
    shapeLabel: 'Rebalance',
  },
  {
    id: 'luxury-pedicure',
    index: '08',
    title: 'Luxury Pedicure',
    description:
      'Warm rosewater mineral soak, gentle pumice exfoliation, hydrating shea mask, tension-relieving foot massage, and long-wear gel polish.',
    price: '₹2,100',
    duration: '70 min',
    finish: 'Warm Rose Spa',
    swatch: 'spa-pedicure',
    palette: ['#EFE3DA', '#E3C6C0', '#9E7670'],
    shapeLabel: 'Soft Square',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All Designs',
  'French Nails',
  'Bridal Nails',
  'Chrome Nails',
  'Minimal Nails',
  'Acrylic Nails',
  'Trendy Nail Art',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Designs'>;
  secondaryCategories?: Exclude<PortfolioCategory, 'All Designs'>[];
  serviceId: string;
  aspectClass: string;
  type: 'photo' | 'plate';
  image?: string;
  alt: string;
  swatch?: SwatchFinish;
  palette?: [string, string, string];
  plateNumber: string;
  notes: string;
  shades: string[];
  duration: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pearl-micro-french',
    title: 'Milky Silk Micro French',
    category: 'Bridal Nails',
    secondaryCategories: ['French Nails'],
    serviceId: 'french-nail-art',
    aspectClass: 'aspect-[3/4]',
    type: 'photo',
    image: '/src/assets/images/portfolio_french_bridal_1798302741276.jpg',
    alt: 'Sheer milky-ivory almond nails with ultra-thin micro French tips and tiny pearl accents on ivory silk',
    plateNumber: 'Plate 01',
    notes:
      'Hand-drawn ultra-fine ivory tips over sheer silk-blush builder gel, crowned with micro freshwater-tone pearl accents for effortless bridal poise.',
    shades: ['Sheer Chantilly', 'Porcelain White', 'Soft Pearl'],
    duration: '75 min',
  },
  {
    id: 'rose-champagne-velvet',
    title: 'Rose Champagne Velvet Cat-Eye',
    category: 'Chrome Nails',
    secondaryCategories: ['Trendy Nail Art'],
    serviceId: 'chrome-cat-eye-nails',
    aspectClass: 'aspect-[4/3]',
    type: 'photo',
    image: '/src/assets/images/portfolio_chrome_cateye_1798302741462.jpg',
    alt: 'Sculpted medium-almond nails finished in rose-champagne chrome and magnetic velvet cat-eye shimmer',
    plateNumber: 'Plate 02',
    notes:
      'Double-magnetized velvet shimmer layered under a mirror-glazed rose champagne chrome veil that shifts effortlessly between warm blush and bronze.',
    shades: ['Rose Quartz', 'Champagne Foil', 'Warm Umber'],
    duration: '85 min',
  },
  {
    id: 'whisper-gold-minimal',
    title: 'Quiet Linen Minimal Linework',
    category: 'Minimal Nails',
    serviceId: 'classic-manicure',
    aspectClass: 'aspect-[3/4]',
    type: 'photo',
    image: '/src/assets/images/portfolio_minimal_nude_1798302741212.jpg',
    alt: 'Short-oval glossy soft nude gel nails accented with whisper-thin rose gold vertical lines',
    plateNumber: 'Plate 03',
    notes:
      'Translucent cashmere-nude overlay with architectural rose-gold micro lines mapped along the center axis of two accent nails.',
    shades: ['Translucent Linen', 'Soft Nude', 'Rose Gold Thread'],
    duration: '60 min',
  },
  {
    id: 'cocoa-tortoiseshell-acrylic',
    title: 'Espresso Tortoiseshell & Gold Foil',
    category: 'Acrylic Nails',
    secondaryCategories: ['Trendy Nail Art'],
    serviceId: 'acrylic-nail-extensions',
    aspectClass: 'aspect-[4/3]',
    type: 'photo',
    image: '/src/assets/images/portfolio_trendy_acrylic_1798302739770.jpg',
    alt: 'Tapered almond acrylic nail extensions with cocoa-brown tortoiseshell swirls and delicate gold leaf flecks',
    plateNumber: 'Plate 04',
    notes:
      'Sculpted tapered almond extensions blending amber cocoa tortoiseshell diffusion with suspended 24k-tone micro foil flecks.',
    shades: ['Blush Jelly', 'Roasted Cocoa', 'Molten Gold Leaf'],
    duration: '110 min',
  },
  {
    id: 'bridal-veil-study',
    title: 'Champagne Veil Bridal Study',
    category: 'Bridal Nails',
    secondaryCategories: ['Minimal Nails'],
    serviceId: 'nail-art-custom-designs',
    aspectClass: 'aspect-[4/5]',
    type: 'plate',
    swatch: 'bridal-pearl',
    palette: ['#F7F1EB', '#EEDDD7', '#C9AAA4'],
    alt: 'Editorial nail lookbook plate illustrating sheer bridal pearl almond silhouette finish',
    plateNumber: 'Study 05',
    notes:
      'Color and finish composition pairing sheer rose-milk base with softly clustered ivory pearls along the lunula arc.',
    shades: ['Ivory Mist', 'Petal Veil', 'Opal Pearl'],
    duration: '90 min',
  },
  {
    id: 'deep-smile-french',
    title: 'Atelier Classic Deep French',
    category: 'French Nails',
    serviceId: 'french-nail-art',
    aspectClass: 'aspect-square',
    type: 'plate',
    swatch: 'micro-french',
    palette: ['#F4EBE3', '#E3CEC0', '#FFFFFF'],
    alt: 'Editorial nail lookbook plate illustrating deep smile-line classic French finish',
    plateNumber: 'Study 06',
    notes:
      'Elongated sculpted smile lines crafted to visually lengthen the natural nail plate with understated Parisian crispness.',
    shades: ['Warm Beige', 'Soft Ivory Tip', 'Crystal Top'],
    duration: '65 min',
  },
  {
    id: 'glazed-espresso-aura',
    title: 'Soft Blush Chrome Glaze',
    category: 'Chrome Nails',
    secondaryCategories: ['Minimal Nails'],
    serviceId: 'chrome-cat-eye-nails',
    aspectClass: 'aspect-[4/5]',
    type: 'plate',
    swatch: 'blush-velvet',
    palette: ['#F2DFDF', '#D9B1B2', '#8F6A68'],
    alt: 'Editorial nail lookbook plate illustrating soft blush velvet glazed chrome finish',
    plateNumber: 'Study 07',
    notes:
      'Fine pearl powder buffed over rosy petal gel to create an airy, lit-from-within satin glow suited for day and evening.',
    shades: ['Blush Silk', 'Mirror Pearl', 'Muted Rose'],
    duration: '75 min',
  },
  {
    id: 'sculpted-almond-taper',
    title: 'Warm Suede Almond Study',
    category: 'Acrylic Nails',
    secondaryCategories: ['Trendy Nail Art'],
    serviceId: 'acrylic-nail-extensions',
    aspectClass: 'aspect-square',
    type: 'plate',
    swatch: 'tortoise-espresso',
    palette: ['#E9D8CB', '#9C7262', '#3A2823'],
    alt: 'Editorial nail lookbook plate illustrating warm espresso suede acrylic nail shape',
    plateNumber: 'Study 08',
    notes:
      'Rich chocolate marbling softened by sheer warm sand negative space, engineered for balanced length and sculptural curve.',
    shades: ['Warm Sand', 'Caramel Haze', 'Deep Espresso'],
    duration: '100 min',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Nail Artist',
    description:
      'Every manicure is executed personally by our trained lead artist with an eye for anatomical balance, symmetry, and editorial restraint.',
  },
  {
    number: '02',
    title: 'Premium Quality Products',
    description:
      'We work exclusively with HEMA-conscious builder gels, low-odor sculpting systems, and salon-grade Japanese pigments chosen for nail health.',
  },
  {
    number: '03',
    title: 'Hygienic & Sanitized Tools',
    description:
      'Stainless-steel instruments undergo multi-stage ultrasonic cleaning and autoclave sterilization sealed in individual pouches for every guest.',
  },
  {
    number: '04',
    title: 'Customized Nail Designs',
    description:
      'No cookie-cutter templates. Nail shape, undertone, and line weight are tailored to your hands, wardrobe palette, and occasion.',
  },
  {
    number: '05',
    title: 'Comfortable Studio Experience',
    description:
      'Unrushed private appointments in warm natural daylight, quiet acoustics, soft linen seating, and herbal tea served on arrival.',
  },
  {
    number: '06',
    title: 'Attention to Every Detail',
    description:
      'Seamless cuticle borders, feather-smooth apex curves, and high-gloss edges built to grow out gracefully for three to four weeks.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Style',
    description:
      'Browse our curated lookbook or bring a personal inspiration photo to explore finishes, shapes, and understated color palettes.',
  },
  {
    step: '02',
    title: 'Book Your Session',
    description:
      'Select your preferred treatment, date, and time window below, then send your booking request straight to our studio on WhatsApp.',
  },
  {
    step: '03',
    title: 'Enjoy Your Experience',
    description:
      'Settle into a serene, one-on-one session with precision nail care, thoughtful consultation, and quiet luxury from start to finish.',
  },
  {
    step: '04',
    title: 'Flaunt Your Nails',
    description:
      'Step out with sculpted, camera-ready nails crafted for longevity, comfort, and effortless everyday poise.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  occasion: string;
  rating: number;
  quote: string;
}

/**
 * Sample testimonials clearly presented as demo showcase content.
 * Replace with verified real client reviews before publishing live.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Ananya S.',
    occasion: 'Bridal Micro French Set',
    rating: 5,
    quote:
      'I wanted nails that looked timeless in wedding close-ups without feeling heavy. The sheer milky finish and tiny pearls lasted three weeks without a single lift.',
  },
  {
    id: 't2',
    name: 'Meera K.',
    occasion: 'Chrome & Cat Eye Nails',
    rating: 5,
    quote:
      'The rose champagne velvet finish catches sunlight so softly. The studio itself feels calm and sunlit — completely unlike a rushed mall salon.',
  },
  {
    id: 't3',
    name: 'Riya P.',
    occasion: 'Minimal Gel Manicure',
    rating: 5,
    quote:
      'My cuticles have never looked cleaner. She helped me pick a warm sheer nude that actually flatters my skin tone and keeps my natural nails healthy.',
  },
];

export interface InstagramTile {
  id: string;
  caption: string;
  meta: string;
  swatch: SwatchFinish;
  palette: [string, string, string];
  shapeLabel: string;
}

export const INSTAGRAM_TILES: InstagramTile[] = [
  {
    id: 'ig-1',
    caption: 'Milky silk tips for late-summer brides.',
    meta: 'Bridal Study · Almond',
    swatch: 'bridal-pearl',
    palette: ['#F7F2EC', '#EBDCD4', '#C4A59F'],
    shapeLabel: 'Silk Pearl',
  },
  {
    id: 'ig-2',
    caption: 'Golden hour magnetic shimmer.',
    meta: 'Cat-Eye · Champagne',
    swatch: 'chrome-cat-eye',
    palette: ['#E9D0C6', '#B88D88', '#6B4943'],
    shapeLabel: 'Velvet Glaze',
  },
  {
    id: 'ig-3',
    caption: 'Quiet linen tones and fine gold linework.',
    meta: 'Minimal · Short Oval',
    swatch: 'minimal-line',
    palette: ['#F3E8E0', '#E4CEC1', '#B88E7B'],
    shapeLabel: 'Fine Line',
  },
  {
    id: 'ig-4',
    caption: 'Warm espresso swirls suspended in blush jelly.',
    meta: 'Acrylic · Tortoiseshell',
    swatch: 'tortoise-espresso',
    palette: ['#EAD9CC', '#966857', '#35241F'],
    shapeLabel: 'Amber Swirl',
  },
  {
    id: 'ig-5',
    caption: 'Delicate atelier botanicals on soft ivory.',
    meta: 'Custom Art · Foil',
    swatch: 'custom-floral',
    palette: ['#F8F2EC', '#E1C4BB', '#8A615C'],
    shapeLabel: 'Botanical',
  },
  {
    id: 'ig-6',
    caption: 'Porcelain care & warm rosewater soak.',
    meta: 'Studio Ritual · Care',
    swatch: 'spa-pedicure',
    palette: ['#EFE3DA', '#E3C6C0', '#9E7670'],
    shapeLabel: 'Rose Ritual',
  },
];
