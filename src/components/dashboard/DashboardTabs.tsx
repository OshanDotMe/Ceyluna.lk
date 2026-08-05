// File: src/components/dashboard/DashboardTabs.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ImageIcon, FileText, MessageSquare } from 'lucide-react';
import ProfileSettingsTab from './ProfileSettingsTab';
import PortfolioManagerTab from './PortfolioManagerTab';
import CVUploadTab from './CVUploadTab';
import ReviewResponsesTab from './ReviewResponsesTab';
import { cn } from '@/lib/utils';
import { Vendor } from '@/types';

const TABS = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'portfolio', label: 'Portfolio', icon: ImageIcon },
  { id: 'credentials', label: 'CV & Credentials', icon: FileText },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function DashboardTabs({ vendor }: { vendor: Vendor }) {
  const [activeTab, setActiveTab] = useState<TabId>('profile');

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="glass rounded-3xl p-2.5 lg:p-3 lg:w-64 shrink-0 h-fit lg:sticky lg:top-24">
        <div className="flex lg:flex-col gap-1.5 overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-medium whitespace-nowrap transition-colors text-left shrink-0 lg:w-full',
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-obsidian/60 dark:text-ivory/60 hover:bg-white/40 dark:hover:bg-white/5'
              )}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="dashboard-tab-active"
                  className="absolute inset-0 bg-cherry-gradient rounded-2xl -z-10 shadow-luxury"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <tab.icon size={17} className="shrink-0" />
              <span className="truncate">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        {activeTab === 'profile' && <ProfileSettingsTab vendor={vendor} />}
        {activeTab === 'portfolio' && <PortfolioManagerTab vendorId={vendor.id} />}
        {activeTab === 'credentials' && <CVUploadTab vendorId={vendor.id} />}
        {activeTab === 'reviews' && <ReviewResponsesTab vendorId={vendor.id} />}
      </div>
    </div>
  );
}