// File: src/lib/constants.ts
import { Category, Province, CulturalTradition, EventPhotographySubcategory } from '@/types';
import {
  Camera, Building2, ClipboardList, Sparkles, Shirt, Gem,
  Flower2, Cake, UtensilsCrossed, Music, Drum, Lightbulb,
  Mail, Car, Palette, Palmtree, Baby, type LucideIcon,
} from 'lucide-react';

export const CATEGORIES: Category[] = [
  { slug: 'photography', name: 'Photographers & Cinematographers', image: '/categories/photography.jpg', description: 'Capture your special moments in timeless elegance.' },
  { slug: 'venues', name: 'Venues & Banquet Halls', image: '/categories/venues.jpg', description: 'Stunning locations for your dream celebration.' },
  { slug: 'wedding-planners', name: 'Wedding Planners', image: '/categories/wedding-planners.jpg', description: 'Expert coordination for a flawless day.' },
  { slug: 'bridal-dressing', name: 'Bridal Dressing & Makeup', image: '/categories/bridal-dressing.jpg', description: 'Transform into your most radiant self.' },
  { slug: 'groom-attire', name: 'Grooms Attire & Nilame', image: '/categories/groom-attire.jpg', description: 'Traditional and modern menswear, tailored to perfection.' },
  { slug: 'jewelry', name: 'Bridal Jewelry & Rings', image: '/categories/jewelry.jpg', description: 'Exquisite pieces to complete your look.' },
  { slug: 'floral-decor', name: 'Floral & Stage Decor', image: '/categories/floral-decor.jpg', description: 'Breathtaking florals and stage design.' },
  { slug: 'wedding-cakes', name: 'Wedding Cakes & Structures', image: '/categories/wedding-cakes.jpg', description: 'Artful confections for your celebration.' },
  { slug: 'catering', name: 'Catering & Food Services', image: '/categories/catering.jpg', description: 'Exceptional cuisine for every guest.' },
  { slug: 'music-dj', name: 'Live Bands & DJs', image: '/categories/music-dj.jpg', description: 'Set the mood with unforgettable music.' },
  { slug: 'traditional-dancers', name: 'Traditional Dancers & Drummers', image: '/categories/traditional-dancers.jpg', description: 'Authentic cultural performances.' },
  { slug: 'light-sound', name: 'Lighting, Sound & LED', image: '/categories/light-sound.jpg', description: 'Technical production that elevates every moment.' },
  { slug: 'invitations', name: 'Invitation Cards & Stationery', image: '/categories/invitations.jpg', description: 'Elegant first impressions for your guests.' },
  { slug: 'wedding-cars', name: 'Wedding Cars & Transport', image: '/categories/wedding-cars.jpg', description: 'Arrive in timeless style.' },
  { slug: 'mehendi', name: 'Mehendi & Henna Artists', image: '/categories/mehendi.jpg', description: 'Intricate artistry for auspicious beginnings.' },
  { slug: 'honeymoon', name: 'Honeymoon Resorts', image: '/categories/honeymoon.jpg', description: 'Begin forever in paradise.' },
  { slug: 'event-photography', name: 'Event Photography', image: '/categories/event-photography.jpg', description: 'Specialized photography for babies, food, commercial, and real estate.' },
];

// Maps each category slug to a lucide-react icon component — used for the
// floating icon badge on category cards and anywhere a compact icon
// representation is needed instead of the full photo.
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  photography: Camera,
  venues: Building2,
  'wedding-planners': ClipboardList,
  'bridal-dressing': Sparkles,
  'groom-attire': Shirt,
  jewelry: Gem,
  'floral-decor': Flower2,
  'wedding-cakes': Cake,
  catering: UtensilsCrossed,
  'music-dj': Music,
  'traditional-dancers': Drum,
  'light-sound': Lightbulb,
  invitations: Mail,
  'wedding-cars': Car,
  mehendi: Palette,
  honeymoon: Palmtree,
  'event-photography': Baby,
};

export const CULTURAL_TRADITIONS: { value: CulturalTradition; label: string }[] = [
  { value: 'Muslim', label: 'Muslim Weddings' },
  { value: 'Tamil', label: 'Hindu / Tamil Weddings' },
  { value: 'Sinhala', label: 'Sinhala Traditional' },
  { value: 'Christian', label: 'Christian Weddings' },
  { value: 'General', label: 'General / All Traditions' },
];

export const EVENT_PHOTOGRAPHY_SUBCATEGORIES: EventPhotographySubcategory[] = [
  'Baby Photography',
  'Food Photography',
  'Commercial Photography',
  'Real Estate Photography',
];

export const PROVINCES: Province[] = [
  { name: 'Western', districts: ['Colombo', 'Gampaha', 'Kalutara'] },
  { name: 'Central', districts: ['Kandy', 'Matale', 'Nuwara Eliya'] },
  { name: 'Southern', districts: ['Galle', 'Matara', 'Hambantota'] },
  { name: 'Northern', districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu'] },
  { name: 'Eastern', districts: ['Batticaloa', 'Ampara', 'Trincomalee'] },
  { name: 'North Western', districts: ['Kurunegala', 'Puttalam'] },
  { name: 'North Central', districts: ['Anuradhapura', 'Polonnaruwa'] },
  { name: 'Uva', districts: ['Badulla', 'Monaragala'] },
  { name: 'Sabaragamuwa', districts: ['Ratnapura', 'Kegalle'] },
];

export const ALL_DISTRICTS: string[] = PROVINCES.flatMap((p) => p.districts);

export const WHATSAPP_MESSAGE_TEMPLATE = (
  vendorName: string,
  category: string,
  city: string
) =>
  `Hello ${vendorName}, I saw your profile on Femmora Weddings and would like to inquire about ${category} in ${city}.`;

export const SITE_CONFIG = {
  name: 'Femmora Weddings',
  domain: 'femmoraweddings.lk',
  tagline: 'Sri Lanka\'s Premier Luxury Wedding Directory',
};

export const PRICING_TYPE_LABELS: Record<string, string> = {
  per_day: 'per day',
  per_event: 'per event',
  starting_package: 'starting package',
  per_person: 'per person',
  per_hour: 'per hour',
};

export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}