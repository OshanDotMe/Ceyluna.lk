// File: src/components/dashboard/CVUploadTab.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Upload, Trash2, Download, Loader2, Plus, Paperclip, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { validateDocFile } from '@/lib/uploadValidation';

interface DocItem {
  id: string;
  title: string;
  path?: string;
  uploadedAt: string;
}

export default function CVUploadTab({ vendorId }: { vendorId: string }) {
  const supabase = createClient();
  const [docs, setDocs] = useState<DocItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Manual "add qualification" form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newFile, setNewFile] = useState<File | null>(null);
  const [addingManual, setAddingManual] = useState(false);
  const manualFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('qualifications')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('uploaded_at', { ascending: false });

      if (!error && data) {
        setDocs(
          data.map((row: any) => ({
            id: row.id,
            title: row.title,
            path: row.file_url || undefined,
            uploadedAt: row.uploaded_at,
          }))
        );
      }
      setLoading(false);
    };
    load();
  }, [vendorId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Quick-upload dropzone — validate all files first
  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    // Document Validation for all files
    for (let i = 0; i < files.length; i++) {
      const validationError = validateDocFile(files[i]);
      if (validationError) {
        alert(validationError);
        return;
      }
    }

    setUploading(true);
    const uploaded: DocItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const path = `${vendorId}/${crypto.randomUUID()}-${file.name}`;

      const { error: uploadError } = await supabase.storage.from('vendor-cv').upload(path, file);
      if (uploadError) {
        console.error('Error uploading document:', uploadError.message);
        continue;
      }

      const { data: inserted, error: insertError } = await supabase
        .from('qualifications')
        .insert({ vendor_id: vendorId, title: file.name, file_url: path })
        .select()
        .single();

      if (insertError) {
        console.error('Error saving document row:', insertError.message);
        continue;
      }

      uploaded.push({
        id: inserted.id,
        title: inserted.title,
        path: inserted.file_url || undefined,
        uploadedAt: inserted.uploaded_at,
      });
    }

    setDocs((prev) => [...uploaded, ...prev]);
    setUploading(false);
  };

  // Manual entry — validate optional attached file before uploading
  const handleAddManual = async () => {
    const title = newTitle.trim();
    if (!title) return;

    // Document Validation if a file is attached
    if (newFile) {
      const validationError = validateDocFile(newFile);
      if (validationError) {
        alert(validationError);
        return;
      }
    }

    setAddingManual(true);
    let filePath: string | undefined;

    if (newFile) {
      const path = `${vendorId}/${crypto.randomUUID()}-${newFile.name}`;
      const { error: uploadError } = await supabase.storage.from('vendor-cv').upload(path, newFile);
      if (uploadError) {
        console.error('Error uploading attached file:', uploadError.message);
      } else {
        filePath = path;
      }
    }

    const { data: inserted, error: insertError } = await supabase
      .from('qualifications')
      .insert({ vendor_id: vendorId, title, file_url: filePath || null })
      .select()
      .single();

    setAddingManual(false);

    if (insertError) {
      console.error('Error adding qualification:', insertError.message);
      return;
    }

    setDocs((prev) => [
      { id: inserted.id, title: inserted.title, path: inserted.file_url || undefined, uploadedAt: inserted.uploaded_at },
      ...prev,
    ]);
    setNewTitle('');
    setNewFile(null);
    setShowAddForm(false);
  };

  const removeDoc = async (doc: DocItem) => {
    setDocs((prev) => prev.filter((d) => d.id !== doc.id));
    if (doc.path) {
      await supabase.storage.from('vendor-cv').remove([doc.path]);
    }
    await supabase.from('qualifications').delete().eq('id', doc.id);
  };

  const downloadDoc = async (doc: DocItem) => {
    if (!doc.path) return;
    setDownloadingId(doc.id);
    const { data, error } = await supabase.storage.from('vendor-cv').createSignedUrl(doc.path, 60);
    setDownloadingId(null);
    if (error || !data) {
      console.error('Error creating signed URL:', error?.message);
      return;
    }
    window.open(data.signedUrl, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Add qualification (text + optional file) */}
      <div className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="heading-safe font-heading text-xl font-medium">Add a Qualification</h3>
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55 mt-1">
              Add a certification, award, or credential — with or without a supporting document.
            </p>
          </div>
          {!showAddForm && (
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
            >
              <Plus size={15} />
              Add
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden"
            >
              <div className="space-y-3 pt-2">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Certified Professional Photographer — SLIP"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
                />

                <input
                  ref={manualFileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  hidden
                  onChange={(e) => setNewFile(e.target.files?.[0] || null)}
                />

                {newFile ? (
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/35 dark:bg-white/5 border border-white/45 dark:border-white/10">
                    <span className="flex items-center gap-2 text-sm truncate min-w-0">
                      <Paperclip size={14} className="text-cherry dark:text-gold shrink-0" />
                      <span className="truncate">{newFile.name}</span>
                    </span>
                    <button
                      onClick={() => setNewFile(null)}
                      aria-label="Remove attached file"
                      className="shrink-0 text-obsidian/40 dark:text-ivory/40 hover:text-red-500 transition-colors"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => manualFileInputRef.current?.click()}
                    className="flex items-center gap-2 text-sm text-cherry dark:text-gold font-medium hover:underline underline-offset-4"
                  >
                    <Paperclip size={14} />
                    Attach a supporting document (optional)
                  </button>
                )}

                <div className="flex gap-2 pt-1">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddManual}
                    disabled={!newTitle.trim() || addingManual}
                    className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    {addingManual ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
                    Save Qualification
                  </motion.button>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewTitle('');
                      setNewFile(null);
                    }}
                    disabled={addingManual}
                    className="text-sm font-medium px-5 py-2.5 rounded-xl border border-white/40 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick dropzone */}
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
          accept=".pdf,.jpg,.jpeg,.png"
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
          {uploading ? 'Uploading...' : 'Quick Upload'}
        </p>
        <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
          Drag & drop files here — the filename becomes the title
        </p>
      </div>

      {/* List */}
      <div className="glass rounded-3xl p-6">
        <h3 className="heading-safe font-heading text-xl font-medium mb-5">Your Qualifications</h3>

        {loading ? (
          <div className="text-center py-12">
            <Loader2 size={24} className="mx-auto animate-spin text-obsidian/30 dark:text-ivory/30" />
          </div>
        ) : docs.length === 0 ? (
          <div className="text-center py-12">
            <FileText size={32} className="mx-auto mb-3 text-obsidian/20 dark:text-ivory/20" />
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
              No qualifications added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/35 dark:bg-white/5 border border-white/45 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/[0.08] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
                    <FileText size={18} className="text-cherry dark:text-gold" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{doc.title}</p>
                    <p className="text-xs text-obsidian/45 dark:text-ivory/45 whitespace-nowrap">
                      {doc.path ? 'With document · ' : 'No document · '}
                      Added{' '}
                      {new Date(doc.uploadedAt).toLocaleDateString('en-GB', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {doc.path && (
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => downloadDoc(doc)}
                      disabled={downloadingId === doc.id}
                      aria-label="Download"
                      className="w-9 h-9 rounded-full bg-cherry/10 dark:bg-gold/10 hover:bg-cherry/20 dark:hover:bg-gold/20 flex items-center justify-center transition-colors"
                    >
                      {downloadingId === doc.id ? (
                        <Loader2 size={15} className="text-cherry dark:text-gold animate-spin" />
                      ) : (
                        <Download size={15} className="text-cherry dark:text-gold" />
                      )}
                    </motion.button>
                  )}
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeDoc(doc)}
                    aria-label="Delete"
                    className="w-9 h-9 rounded-full bg-white/35 dark:bg-white/5 hover:bg-red-500/15 flex items-center justify-center transition-colors group"
                  >
                    <Trash2 size={15} className="text-obsidian/50 dark:text-ivory/50 group-hover:text-red-500" />
                  </motion.button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}