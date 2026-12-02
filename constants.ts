import { Service, Testimonial, NavLink } from './types';
import { Leaf, Droplets, Sun, Sparkles, Zap, Wind, Waves } from 'lucide-react';

export const BOOKING_URL =
  'https://book.squareup.com/appointments/y2pscmw5yy6gci/location/L0VK989FSAD40/services';

// ── Links ─────────────────────────────────────────────────────
// Leave a link as '' to hide it on the site.
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/gloworganic8/',
  googleReviews: 'https://maps.app.goo.gl/36LT1qP6yiDMqoGM7',
};

// ── First-visit offer (applies to all services) ──────────────
export const FIRST_VISIT_OFFER = {
  enabled: true,
  percent: 20,
};

// ── Packages ─────────────────────────────────────────────────
export interface TreatmentPackage {
  name: string;
  sessions: number;
  price: string;
  savings?: string; // short badge, e.g. '10% off'
  includes: string[];
  description?: string;
  note?: string; // small print under the buttons
}
export const PACKAGES: TreatmentPackage[] = [
  {
    name: 'PRX Package',
    sessions: 4,
    price: '$930',
    savings: '10% off',
    description: 'A course of four PRX biostimulator treatments for smoother, brighter, firmer-looking skin.',
    includes: [
      '4 PRX treatments',
      '10% off the individual treatment price',
      'Home care products worth $150 included',
    ],
    note: 'The first-visit 20% offer does not apply to packages.',
  },
];

// ── Reviews ──────────────────────────────────────────────────
// Copy reviews word for word from her Google Business page.
// The section shows a "Read our reviews on Google" card until this list has entries.
export interface Review {
  name: string;
  rating: number; // 1-5
  text: string;
  date?: string; // e.g. 'October 2026'
}
export const REVIEWS: Review[] = [
  {
    name: 'Luci Volpert',
    rating: 5,
    text: 'I have been receiving facials from Zula for the past 6 months and highly recommend her services. Her depth of knowledge, experience, and care she takes is truly an amazing experience.',
  },
  {
    name: 'Sori A',
    rating: 5,
    text: "I've been getting my facials and other treatments with Zula for 14 years, and I truly wouldn't trust anyone else with my sensitive skin. Her expertise, knowledge and care have kept my complexion healthy and glowing through every stage of…",
  },
  {
    name: 'Ava',
    rating: 5,
    text: "I visit Zula almost every month for about four years and I couldn’t be more impressed with the experience. She is incredibly polite, professional, and truly dedicated to her job.",
  },
];

// ── Gallery ──────────────────────────────────────────────────
// Put photos in /public/gallery/ and list them here (newest first).
export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}
export const GALLERY: GalleryPhoto[] = [
  { src: '/gallery/treatment-room-mandala.jpg', alt: 'Treatment room with the mandala wall, soft lighting and facial equipment', caption: 'The treatment room' },
  { src: '/owner.jpg', alt: 'Zula, founder of Glow Organic, in the studio', caption: 'Zula, Master Esthetician & Tibetan Reiki Healer' },
  { src: '/gallery/hallway-arch.jpg', alt: 'Softly lit studio hallway leading to an arched mirror', caption: 'A calm welcome' },
  { src: '/gallery/treatment-room-green.jpg', alt: 'Treatment bed beneath the mandala wall with green accent lighting', caption: 'Relax · Rejuvenate · Glow' },
  { src: '/gallery/body-contouring-result.jpg', alt: 'Before and after a body contouring treatment on the abdomen', caption: 'Body contouring: before & after' },
  { src: '/gallery/zula-portrait.jpg', alt: 'Portrait of Zula outdoors among green leaves', caption: 'Zula' },
  { src: '/gallery/treatment-room-arch.jpg', alt: 'Treatment room with an arched mirror, plants and natural light', caption: 'Studio details' },
  { src: '/gallery/studio-entrance.jpg', alt: 'Studio entrance, suite 119 at 1604 Village Market Blvd SE, Leesburg', caption: 'Find us at Suite 119' },
];

export const NAVIGATION_LINKS = [
  { label: 'Menu', href: `#${NavLink.SERVICES}` },
  { label: 'Packages', href: '#packages' },
  { label: 'Philosophy', href: `#${NavLink.ABOUT}` },
  { label: 'Founder', href: '#founder' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: `#${NavLink.CONTACT}` },
];

export const SERVICE_CATEGORIES = [
  {
    id: 'signature-facials',
    title: "Signature Facials",
    description: "Holistic treatments for immediate glow and deep cleansing.",
    items: [
      {
        id: 'f1',
        title: 'Silk Peel Hydro Facial',
        description: 'Diamond Glow Hydro Dermabrasion simultaneously exfoliates, extracts debris, and infuses up to three serums. Includes mild extraction, massage, and mask for rejuvenated, hydrated, and voluminous skin.',
        price: '$143.00',
        duration: '1 hr 15 min'
      },
      {
        id: 'f2',
        title: 'Deep Cleaning Facial',
        description: 'Concentrates on congested pores and oily dehydrated skin. Includes exfoliation, manual extractions, Hydro Derm suction cleansing, oxygen infusion, and mask. Reduces inflammation and detoxifies.',
        price: '$95.00',
        duration: '55 min'
      },
      {
        id: 'f3',
        title: 'Express Facial',
        description: 'Created for the person on the go. Formulated to refresh, renew and revitalize – working with all skin types to reveal more youthful, healthy skin in minimum time.',
        price: '$55.00',
        duration: '30 min'
      },
       {
        id: 'f4',
        title: 'Facial Massage',
        description: 'A dedicated massage session designed to stimulate blood flow, relieve tension, and promote lymphatic drainage.',
        price: '$65.00',
        duration: '45 min'
      }
    ]
  },
  {
    id: 'clinical-rejuvenation',
    title: "Clinical Rejuvenation",
    description: "Advanced modalities for structural lifting and resurfacing.",
    items: [
      
      {
        id: 'c1',
        title: 'PRX-PLUS',
        description: 'Advanced Topical Biostimulator for mature or photoaged skin. Targets deeper signs of aging to smooth wrinkles and visibly correct hyperpigmentation with enhanced collagen activation.',
        price: '$359.00',
        duration: 'Consult'
      },
      {
        id: 'c2',
        title: 'PRX',
        description: 'Advanced Topical Biostimulator for mature or photoaged skin. Targets deeper signs of aging to smooth wrinkles and visibly correct hyperpigmentation with enhanced collagen activation.',
        price: '$250.00',
        duration: 'Consult'
      },
      {
        id: 'c3',
        title: 'PRX°C Radiance',
        description: 'Topical Biostimulator with the antioxidant power of Vitamin C. Boosts collagen synthesis and neutralizes free radicals for a radiant complexion.',
        price: '$300.00',
        duration: 'Consult'
      },
       {
        id: 'c4',
        title: 'Radio Frequency Toning',
        description: 'Uses controlled RF energy to heat deeper skin layers. Stimulates collagen and elastic fiber production to improve elasticity, tone, and reduce wrinkles and sagging.',
        price: '$180.00',
        duration: '1 hr'
      },
      {
        id: 'c5',
        title: 'Chemical Peel',
        description: 'Uses a chemical solution to exfoliate and remove dead skin cells. Promotes cellular turnover for a smoother, brighter complexion.',
        price: '$100.00',
        duration: '30 min'
      }
    ]
  },
  {
    id: 'body-enhancements',
    title: "Body & Enhancements",
    description: "Targeted treatments for body sculpting and finishing touches.",
    items: [
      {
        id: 'b1',
        title: 'Body Detox & Slimming',
        description: 'Targets stubborn curves (waist, hips, arms, legs). Promotes fat reduction, cellulite reduction, enhanced circulation, and metabolism boost using potent botanical ingredients.',
        price: '$150.00',
        duration: '1 hr 30 min'
      },
      {
        id: 'e1',
        title: 'Dermaplaning',
        description: 'Manual exfoliation method that removes dead skin cells and vellus hair for an ultra-smooth finish.',
        price: '$40.00',
        duration: '15 min'
      }
    ]
  }
];

export const SERVICES: Service[] = []; 

export const MACHINES = [
  {
    id: 'm1',
    name: 'Celluma PRO',
    type: 'LED Light Therapy',
    description: 'NASA-developed light energy to treat acne, inflammation, and fine lines.',
    icon: Sun
  },
  {
    id: 'm2',
    name: 'Bio-Therapeutic Platinum',
    type: 'Microcurrent',
    description: 'True microcurrent technology that re-educates facial muscles for an instant lift.',
    icon: Zap
  },
  {
    id: 'm3',
    name: 'OxyLight® Ionix',
    type: 'Oxygen Infusion',
    description: 'Delivers 98% pure oxygen and negative ions to revitalize cellular health.',
    icon: Wind
  },
  {
    id: 'm4',
    name: 'DiamondTome™',
    type: 'Microdermabrasion',
    description: 'Crystal-free exfoliation wand for smooth, polished skin texture.',
    icon: Sparkles
  }
];

export const FEATURES = [
  {
    icon: Leaf,
    title: 'Botanical Purity',
    description: 'We use only the finest plant-based ingredients sourced from sustainable farms.'
  },
  {
    icon: Droplets,
    title: 'Hydration Focused',
    description: 'Our treatments prioritize deep hydration to restore your skin\'s essential moisture barrier.'
  },
  {
    icon: Sun,
    title: 'Holistic Wellness',
    description: 'We treat the skin from within, considering your lifestyle and overall well-being.'
  },
  {
    icon: Sparkles,
    title: 'Modern Technology',
    description: 'Combining ancient wisdom with modern non-invasive tools for optimal results.'
  }
];
