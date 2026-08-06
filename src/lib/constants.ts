// File: src/lib/constants.ts
import { Category, Province } from '@/types';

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

export const CATEGORIES: Category[] = [
  { slug: 'photography', name: 'Photographers & Cinematographers', image: '/categories/photography.jpeg', description: 'Capture your special moments in timeless elegance.' },
  { slug: 'venues', name: 'Venues & Banquet Halls', image: '/categories/venues.jpeg', description: 'Stunning locations for your dream celebration.' },
  { slug: 'wedding-planners', name: 'Wedding Planners', image: '/categories/wedding-planners.jpeg', description: 'Expert coordination for a flawless day.' },
  { slug: 'bridal-dressing', name: 'Bridal Dressing & Makeup', image: '/categories/bridal-dressing.jpeg', description: 'Transform into your most radiant self.' },
  { slug: 'groom-attire', name: 'Grooms Attire & Nilame', image: '/categories/groom-attire.jpeg', description: 'Traditional and modern menswear, tailored to perfection.' },
  { slug: 'jewelry', name: 'Bridal Jewelry & Rings', image: '/categories/jewelry.jpeg', description: 'Exquisite pieces to complete your look.' },
  { slug: 'floral-decor', name: 'Floral & Stage Decor', image: '/categories/floral-decor.jpeg', description: 'Breathtaking florals and stage design.' },
  { slug: 'wedding-cakes', name: 'Wedding Cakes & Structures', image: '/categories/wedding-cakes.jpeg', description: 'Artful confections for your celebration.' },
  { slug: 'catering', name: 'Catering & Food Services', image: '/categories/catering.jpeg', description: 'Exceptional cuisine for every guest.' },
  { slug: 'music-dj', name: 'Live Bands & DJs', image: '/categories/music-dj.jpeg', description: 'Set the mood with unforgettable music.' },
  { slug: 'traditional-dancers', name: 'Traditional Dancers & Drummers', image: '/categories/traditional-dancers.jpeg', description: 'Authentic cultural performances.' },
  { slug: 'light-sound', name: 'Lighting, Sound & LED', image: '/categories/light-sound.jpeg', description: 'Technical production that elevates every moment.' },
  { slug: 'invitations', name: 'Invitation Cards & Stationery', image: '/categories/invitations.jpeg', description: 'Elegant first impressions for your guests.' },
  { slug: 'wedding-cars', name: 'Wedding Cars & Transport', image: '/categories/wedding-cars.jpeg', description: 'Arrive in timeless style.' },
  { slug: 'mehendi', name: 'Mehendi & Henna Artists', image: '/categories/mehendi.jpeg', description: 'Intricate artistry for auspicious beginnings.' },
  { slug: 'honeymoon', name: 'Honeymoon Resorts', image: '/categories/honeymoon.jpeg', description: 'Begin forever in paradise.' },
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
  `Hello ${vendorName}, I saw your profile on ceylonwedding.lk and would like to inquire about ${category} in ${city}.`;


export const SITE_CONFIG = {
  name: 'Ceylon Wedding',
  domain: 'ceylonwedding.lk',
  tagline: 'Sri Lanka\'s Premier Luxury Wedding Directory',
};