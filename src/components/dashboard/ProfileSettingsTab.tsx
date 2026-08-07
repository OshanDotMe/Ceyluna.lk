// File: src/components/dashboard/ProfileSettingsTab.tsx
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera, Save, Loader2, ImagePlus, Heart, CheckCircle2, Camera as CameraIcon } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { CATEGORIES, PROVINCES, CULTURAL_TRADITIONS, EVENT_PHOTOGRAPHY_SUBCATEGORIES } from '@/lib/constants';
import { Vendor, CulturalTradition, EventPhotographySubcategory } from '@/types';
import { cn } from '@/lib/utils';
import { saveCulturalSpecializationAction } from '@/app/dashboard/culture-actions';
import { saveSubcategoriesAction } from '@/app/dashboard/subcategory-actions';

export default function ProfileSettingsTab({ vendor }: { vendor: Vendor }) {
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [coverUrl, setCoverUrl] = useState(vendor.coverPhoto || '');
  const [avatarUrl, setAvatarUrl] = useState(vendor.avatar || '');
  const [logoUrl, setLogoUrl] = useState(vendor.logoUrl || '');

  const coverInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: vendor.name,
    category: vendor.category,
    province: vendor.province,
    district: vendor.district,
    city: vendor.city,
    whatsappNumber: vendor.whatsappNumber,
    shortDescription: vendor.shortDescription || '',
    fullDescription: vendor.fullDescription || '',
  });

  const availableDistricts = PROVINCES.find((p) => p.name === form.province)?.districts || [];

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  // Cultural specialization
  const [traditions, setTraditions] = useState<CulturalTradition[]>(vendor.culturalSpecialization || []);
  const [savingCulture, setSavingCulture] = useState(false);
  const [cultureSaved, setCultureSaved] = useState(false);
  const [cultureError, setCultureError] = useState<string | null>(null);

  const toggleTradition = (tradition: CulturalTradition) => {
    setTraditions((prev) =>
      prev.includes(tradition) ? prev.filter((t) => t !== tradition) : [...prev, tradition]
    );
    setCultureSaved(false);
  };

  const handleSaveCulture = async () => {
    setCultureError(null);
    setSavingCulture(true);
    const result = await saveCulturalSpecializationAction(vendor.id, traditions);
    setSavingCulture(false);

    if (!result.success) {
      setCultureError(result.error || 'Something went wrong.');
      return;
    }
    setCultureSaved(true);
    setTimeout(() => setCultureSaved(false), 2500);
  };

  // Event Photography sub-categories — only relevant when the vendor's
  // category is event-photography. Uses form.category (live select state)
  // rather than vendor.category (original DB value) so this section
  // appears/disappears immediately if the vendor changes their category
  // in the form below, without needing to save first.
  const [subcategories, setSubcategories] = useState<EventPhotographySubcategory[]>(
    vendor.subcategories || []
  );
  const [savingSubcategories, setSavingSubcategories] = useState(false);
  const [subcategoriesSaved, setSubcategoriesSaved] = useState(false);
  const [subcategoriesError, setSubcategoriesError] = useState<string | null>(null);

  const toggleSubcategory = (sub: EventPhotographySubcategory) => {
    setSubcategories((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
    setSubcategoriesSaved(false);
  };

  const handleSaveSubcategories = async () => {
    setSubcategoriesError(null);
    setSavingSubcategories(true);
    const result = await saveSubcategoriesAction(vendor.id, subcategories);
    setSavingSubcategories(false);

    if (!result.success) {
      setSubcategoriesError(result.error || 'Something went wrong.');
      return;
    }
    setSubcategoriesSaved(true);
    setTimeout(() => setSubcategoriesSaved(false), 2500);
  };

  const uploadImage = async (
    file: File,
    bucket: 'vendor-covers' | 'vendor-avatars' | 'vendor-logos',
    column: 'cover_photo' | 'avatar' | 'logo_url',
    setUrl: (url: string) => void,
    setUploading: (v: boolean) => void
  ) => {
    setUploading(true);
    const ext = file.name.split('.').pop();
    const path = `${vendor.id}/${column}-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(path, file, { upsert: true });

    if (uploadError) {
      console.error(`Error uploading ${column}:`, uploadError.message);
      setUploading(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(path);
    const publicUrl = publicUrlData.publicUrl;

    const { error: updateError } = await supabase
      .from('vendors')
      .update({ [column]: publicUrl })
      .eq('id', vendor.id);

    if (updateError) {
      console.error(`Error saving ${column} URL:`, updateError.message);
    } else {
      setUrl(publicUrl);
    }
    setUploading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from('vendors')
      .update({
        name: form.name,
        category: form.category,
        province: form.province,
        district: form.district,
        city: form.city,
        whatsapp_number: form.whatsappNumber,
        short_description: form.shortDescription,
        full_description: form.fullDescription,
      })
      .eq('id', vendor.id);

    setSaving(false);
    if (error) {
      console.error('Error saving profile:', error.message);
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const fieldClass =
    'w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all placeholder:text-obsidian/35 dark:placeholder:text-ivory/35';
  const labelClass =
    'text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block';

  return (
    <div className="space-y-6">
      {/* Cover + Avatar + Logo — unchanged */}
      <div className="glass rounded-3xl overflow-hidden">
        <div className="relative h-40 md:h-52 bg-cherry/10 dark:bg-gold/10">
          {coverUrl && (
            <Image src={coverUrl} alt="Cover" fill sizes="100vw" className="object-cover" />
          )}
          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            hidden
            disabled={uploadingCover}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadImage(file, 'vendor-covers', 'cover_photo', setCoverUrl, setUploadingCover);
              e.target.value = '';
            }}
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => coverInputRef.current?.click()}
            disabled={uploadingCover}
            className="absolute bottom-3 right-3 z-10 flex items-center gap-2 bg-white/80 dark:bg-obsidian/70 backdrop-blur-md border border-white/50 dark:border-white/10 px-3.5 py-2.5 rounded-xl text-xs font-semibold hover:bg-white/95 dark:hover:bg-obsidian/90 transition-colors cursor-pointer disabled:opacity-60 shadow-glass"
          >
            {uploadingCover ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
            {uploadingCover ? 'Uploading...' : 'Change Cover'}
          </motion.button>
        </div>

        <div className="relative px-6 pb-6">
          <div className="flex items-end gap-4">
            <div className="relative -mt-12 w-24 h-24 rounded-2xl overflow-hidden border-4 border-ivory dark:border-obsidian shadow-luxury-lg bg-cherry/5 dark:bg-gold/5 shrink-0">
              {avatarUrl && <Image src={avatarUrl} alt="Avatar" fill sizes="96px" className="object-cover" />}
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                hidden
                disabled={uploadingAvatar}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadImage(file, 'vendor-avatars', 'avatar', setAvatarUrl, setUploadingAvatar);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="absolute inset-0 z-10 bg-obsidian/55 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
              >
                {uploadingAvatar ? (
                  <Loader2 size={18} className="text-white animate-spin" />
                ) : (
                  <Camera size={18} className="text-white" />
                )}
              </button>
            </div>

            <div className="relative -mt-6 w-16 h-16 rounded-full overflow-hidden border-4 border-ivory dark:border-obsidian shadow-luxury bg-white dark:bg-obsidianLight shrink-0">
              {logoUrl ? (
                <Image src={logoUrl} alt="Logo" fill sizes="64px" className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-cherry/5 dark:bg-gold/5">
                  <ImagePlus size={18} className="text-cherry/40 dark:text-gold/40" />
                </div>
              )}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                hidden
                disabled={uploadingLogo}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadImage(file, 'vendor-logos', 'logo_url', setLogoUrl, setUploadingLogo);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                disabled={uploadingLogo}
                className="absolute inset-0 z-10 bg-obsidian/55 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
              >
                {uploadingLogo ? (
                  <Loader2 size={15} className="text-white animate-spin" />
                ) : (
                  <Camera size={15} className="text-white" />
                )}
              </button>
            </div>

            <div className="pb-1">
              <p className="text-xs font-semibold text-obsidian/60 dark:text-ivory/60">Business Logo</p>
              <p className="text-xs text-obsidian/40 dark:text-ivory/40">
                Shown on your vendor card, separate from your profile photo
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cultural Specialization — unchanged */}
      <div className="glass rounded-3xl p-6 md:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
            <Heart size={18} className="text-cherry dark:text-gold" />
          </div>
          <div>
            <h2 className="heading-safe font-heading text-xl font-medium">Wedding Traditions</h2>
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
              Select the wedding traditions you specialize in — shown as badges on your profile and listing card.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CULTURAL_TRADITIONS.map((t) => {
            const isSelected = traditions.includes(t.value);
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => toggleTradition(t.value)}
                className={cn(
                  'flex items-center justify-between gap-2 px-4 py-3 rounded-2xl border text-left text-sm font-medium transition-colors',
                  isSelected
                    ? 'bg-cherry text-white border-cherry'
                    : 'bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10 text-obsidian/70 dark:text-ivory/70 hover:bg-white/50 dark:hover:bg-white/10'
                )}
              >
                <span className="truncate">{t.label}</span>
                {isSelected && <CheckCircle2 size={16} className="shrink-0" />}
              </button>
            );
          })}
        </div>

        {cultureError && <p className="text-sm text-red-600 dark:text-red-400">{cultureError}</p>}

        <div className="flex items-center gap-4 pt-1">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveCulture}
            disabled={savingCulture}
            className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-luxury"
          >
            {savingCulture ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {savingCulture ? 'Saving...' : 'Save Traditions'}
          </motion.button>
          {cultureSaved && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-green-600 dark:text-green-400 font-medium"
            >
              Saved successfully
            </motion.span>
          )}
        </div>
      </div>

      {/* Event Photography Sub-Categories — new, conditional block.
          Uses form.category (live) so it appears the instant the vendor
          switches TO event-photography in the select below, even before
          they've clicked "Save Changes" on the main form. */}
      {form.category === 'event-photography' && (
        <div className="glass rounded-3xl p-6 md:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
              <CameraIcon size={18} className="text-cherry dark:text-gold" />
            </div>
            <div>
              <h2 className="heading-safe font-heading text-xl font-medium">Photography Sub-Category</h2>
              <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
                Select what you specialize in — shown as badges on your profile and listing card.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {EVENT_PHOTOGRAPHY_SUBCATEGORIES.map((sub) => {
              const isSelected = subcategories.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleSubcategory(sub)}
                  className={cn(
                    'flex items-center justify-between gap-2 px-4 py-3 rounded-2xl border text-left text-sm font-medium transition-colors',
                    isSelected
                      ? 'bg-cherry text-white border-cherry'
                      : 'bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10 text-obsidian/70 dark:text-ivory/70 hover:bg-white/50 dark:hover:bg-white/10'
                  )}
                >
                  <span className="truncate">{sub}</span>
                  {isSelected && <CheckCircle2 size={16} className="shrink-0" />}
                </button>
              );
            })}
          </div>

          {subcategoriesError && (
            <p className="text-sm text-red-600 dark:text-red-400">{subcategoriesError}</p>
          )}

          <div className="flex items-center gap-4 pt-1">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveSubcategories}
              disabled={savingSubcategories}
              className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-luxury"
            >
              {savingSubcategories ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {savingSubcategories ? 'Saving...' : 'Save Sub-Category'}
            </motion.button>
            {subcategoriesSaved && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm text-green-600 dark:text-green-400 font-medium"
              >
                Saved successfully
              </motion.span>
            )}
          </div>
        </div>
      )}

      {/* Business Information form — unchanged */}
      <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
        <h2 className="heading-safe font-heading text-2xl font-medium">Business Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Business Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <select
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className={cn(fieldClass, 'cursor-pointer')}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Province</label>
            <select
              value={form.province}
              onChange={(e) => handleChange('province', e.target.value)}
              className={cn(fieldClass, 'cursor-pointer')}
            >
              {PROVINCES.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>District</label>
            <select
              value={form.district}
              onChange={(e) => handleChange('district', e.target.value)}
              className={cn(fieldClass, 'cursor-pointer')}
            >
              {availableDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass}>WhatsApp Number</label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => handleChange('whatsappNumber', e.target.value)}
              placeholder="94771234567"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Short Description</label>
          <input
            type="text"
            value={form.shortDescription}
            onChange={(e) => handleChange('shortDescription', e.target.value)}
            maxLength={100}
            className={fieldClass}
          />
          <p className="text-xs text-obsidian/45 dark:text-ivory/45 mt-1.5">
            {form.shortDescription.length}/100 — shown on cards and search results
          </p>
        </div>

        <div>
          <label className={labelClass}>Full Description</label>
          <textarea
            value={form.fullDescription}
            onChange={(e) => handleChange('fullDescription', e.target.value)}
            rows={5}
            className={cn(fieldClass, 'resize-none leading-relaxed')}
          />
        </div>

        <div className="flex items-center gap-4 pt-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-luxury"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Saving...' : 'Save Changes'}
          </motion.button>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-green-600 dark:text-green-400 font-medium"
            >
              Saved successfully
            </motion.span>
          )}
        </div>
      </div>
    </div>
  );
}