// File: src/components/dashboard/PortfolioManagerTab.tsx
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Upload, X, GripVertical, ImageIcon, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
  useSortable,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { validateImageFile } from '@/lib/uploadValidation';

interface PortfolioItem {
  id: string;
  url: string;
  path: string;
  sortOrder: number;
}

function SortablePortfolioCard({
  item,
  onRemove,
}: {
  item: PortfolioItem;
  onRemove: (item: PortfolioItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative aspect-square rounded-2xl overflow-hidden border border-white/50 dark:border-white/10 bg-white/25 dark:bg-white/5 touch-none transition-shadow ${
        isDragging ? 'shadow-luxury-lg' : ''
      }`}
    >
      <Image src={item.url} alt="Portfolio" fill sizes="200px" className="object-cover pointer-events-none" />
      <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/40 transition-colors" />

      <button
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
        className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-white/25 backdrop-blur-md border border-white/30
                   flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity
                   cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={14} className="text-white" />
      </button>

      <button
        onClick={() => onRemove(item)}
        aria-label="Remove image"
        className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-cherry/85 backdrop-blur-md flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-opacity hover:bg-cherry z-10"
      >
        <X size={14} className="text-white" />
      </button>
    </div>
  );
}

export default function PortfolioManagerTab({ vendorId }: { vendorId: string }) {
  const supabase = createClient();
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('portfolio')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('sort_order', { ascending: true });

      if (!error && data) {
        setItems(
          data.map((row: any) => ({
            id: row.id,
            url: row.url,
            path: row.storage_path || '',
            sortOrder: row.sort_order,
          }))
        );
      }
      setLoading(false);
    };
    load();
  }, [vendorId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    for (let i = 0; i < files.length; i++) {
      const validationError = validateImageFile(files[i]);
      if (validationError) {
        alert(validationError);
        return;
      }
    }
    setUploading(true);

    const startOrder = items.length;
    const uploaded: PortfolioItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const ext = file.name.split('.').pop();
      const path = `${vendorId}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('vendor-portfolio')
        .upload(path, file);

      if (uploadError) {
        console.error('Error uploading portfolio image:', uploadError.message);
        continue;
      }

      const { data: publicUrlData } = supabase.storage.from('vendor-portfolio').getPublicUrl(path);

      const { data: inserted, error: insertError } = await supabase
        .from('portfolio')
        .insert({
          vendor_id: vendorId,
          url: publicUrlData.publicUrl,
          storage_path: path,
          sort_order: startOrder + i,
        })
        .select()
        .single();

      if (insertError) {
        console.error('Error saving portfolio row:', insertError.message);
        continue;
      }

      uploaded.push({
        id: inserted.id,
        url: inserted.url,
        path: inserted.storage_path,
        sortOrder: inserted.sort_order,
      });
    }

    setItems((prev) => [...prev, ...uploaded]);
    setUploading(false);
  };

  const removeItem = async (item: PortfolioItem) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    if (item.path) {
      await supabase.storage.from('vendor-portfolio').remove([item.path]);
    }
    await supabase.from('portfolio').delete().eq('id', item.id);
  };

  const persistOrder = useCallback(
    async (ordered: PortfolioItem[]) => {
      await Promise.all(
        ordered.map((item, index) =>
          supabase.from('portfolio').update({ sort_order: index }).eq('id', item.id)
        )
      );
    },
    [] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setItems((prev) => {
      const oldIndex = prev.findIndex((i) => i.id === active.id);
      const newIndex = prev.findIndex((i) => i.id === over.id);
      const newOrder = arrayMove(prev, oldIndex, newIndex);
      persistOrder(newOrder);
      return newOrder;
    });
  };

  return (
    <div className="space-y-6">
      {/* Upload dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !uploading && fileInputRef.current?.click()}
        className={`glass rounded-3xl p-10 text-center cursor-pointer transition-all border-2 border-dashed ${
          dragActive
            ? 'border-cherry dark:border-gold bg-cherry/5 dark:bg-gold/5 scale-[1.01]'
            : 'border-white/50 dark:border-white/10'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-cherry-gradient flex items-center justify-center shadow-luxury">
          {uploading ? (
            <Loader2 size={22} className="text-white animate-spin" />
          ) : (
            <Upload size={22} className="text-white" />
          )}
        </div>
        <p className="heading-safe font-heading text-lg font-medium mb-1">
          {uploading ? 'Uploading...' : 'Drag & drop images here'}
        </p>
        <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
          or click to browse — JPG, PNG up to 10MB each
        </p>
      </div>

      {/* Portfolio grid */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="heading-safe font-heading text-xl font-medium">Portfolio Images</h3>
          <span className="text-xs text-obsidian/45 dark:text-ivory/45 whitespace-nowrap">
            {items.length} images
          </span>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <Loader2 size={24} className="mx-auto animate-spin text-obsidian/30 dark:text-ivory/30" />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12">
            <ImageIcon size={32} className="mx-auto mb-3 text-obsidian/20 dark:text-ivory/20" />
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
              No images yet — upload some above to build your portfolio.
            </p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      viewport={{ once: true }}
                    >
                      <SortablePortfolioCard item={item} onRemove={removeItem} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </SortableContext>
          </DndContext>
        )}
        <p className="text-xs leading-relaxed text-obsidian/45 dark:text-ivory/45 mt-4">
          Drag images to reorder how they appear on your public profile.
        </p>
      </div>
    </div>
  );
}