// File: src/components/vendors/QualificationsCV.tsx
'use client';

import { FileText, Download, Award } from 'lucide-react';
import { QualificationDoc } from '@/types';

export default function QualificationsCV({ docs }: { docs: QualificationDoc[] }) {
  if (docs.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
          No qualifications listed yet.
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-4 space-y-3">
      {docs.map((doc) => (
        <div
          key={doc.id}
          className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
              {doc.fileUrl ? (
                <FileText size={18} className="text-cherry dark:text-gold" />
              ) : (
                <Award size={18} className="text-cherry dark:text-gold" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{doc.title}</p>
              <p className="text-xs text-obsidian/40 dark:text-ivory/40 whitespace-nowrap">
                Added{' '}
                {new Date(doc.uploadedAt).toLocaleDateString('en-GB', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
          {doc.fileUrl && (
            <a
              href={doc.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              aria-label={`Download ${doc.title}`}
              className="w-9 h-9 rounded-full bg-cherry/10 dark:bg-gold/10 hover:bg-cherry/20 dark:hover:bg-gold/20 flex items-center justify-center shrink-0 transition-colors"
            >
              <Download size={15} className="text-cherry dark:text-gold" />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}