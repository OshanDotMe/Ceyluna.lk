// File: src/components/vendors/CustomWhatsAppButton.tsx
'use client';

import { MessageCircle } from 'lucide-react';
import { WHATSAPP_MESSAGE_TEMPLATE, CATEGORIES } from '@/lib/constants';
import { CategorySlug } from '@/types';

interface CustomWhatsAppButtonProps {
  vendorName: string;
  whatsappNumber: string;
  category: CategorySlug;
  city: string;
  className?: string;
  fullWidth?: boolean;
}

export default function CustomWhatsAppButton({
  vendorName,
  whatsappNumber,
  category,
  city,
  className = '',
  fullWidth = false,
}: CustomWhatsAppButtonProps) {
  const categoryName = CATEGORIES.find((c) => c.slug === category)?.name || category;
  const message = WHATSAPP_MESSAGE_TEMPLATE(vendorName, categoryName, city);
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A]
                  text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors
                  shadow-luxury ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle size={18} />
      Inquire on WhatsApp
    </a>
  );
}