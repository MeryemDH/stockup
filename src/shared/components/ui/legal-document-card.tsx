import { useState } from 'react';
import { ExternalLink, Eye, LucideIcon, ImageOff, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from './dialog';

interface DocumentCardProps {
  label: string;
  url?: string | null;
  icon: LucideIcon;
}

export function DocumentCard({ label, url, icon: Icon }: DocumentCardProps) {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <div
        className="group relative rounded-md overflow-hidden h-full"
        style={{
          border: '1px solid var(--border)',
          background: 'var(--accent)',
          cursor: url ? 'pointer' : 'default'
        }}
        onClick={() => url && !imgError && setOpen(true)}
      >
        {/* ── Thumbnail ou fallback ── */}
        {url && !imgError ? (
          <img
            src={url}
            alt={label}
            onError={() => setImgError(true)}
            className="w-full h-auto object-cover "
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
            {imgError ? (
              <ImageOff
                className="h-5 w-5"
                style={{ color: 'var(--muted-foreground)', opacity: 0.4 }}
              />
            ) : (
              <Icon
                className="h-5 w-5"
                style={{ color: 'var(--muted-foreground)', opacity: 0.4 }}
              />
            )}
            <span
              className="text-[10px]"
              style={{ color: 'var(--muted-foreground)' }}
            >
              {label}
            </span>
          </div>
        )}

        {/* ── Label en bas toujours visible ── */}
        {url && !imgError && (
          <div
            className="absolute bottom-0 left-0 right-0 px-2 py-1"
            style={{ background: 'rgba(0,0,0,0.45)' }}
          >
            <span className="text-[10px] font-medium text-white truncate block">
              {label}
            </span>
          </div>
        )}

        {/* ── Hover overlay ── */}
        {url && (
          <div
            className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
              className="flex items-center justify-center rounded-md"
              style={{
                width: 28,
                height: 28,
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: 'white',
                cursor: 'pointer'
              }}
              title="View"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center rounded-md"
              style={{
                width: 28,
                height: 28,
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: 'white',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
              title="Open in new tab"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg p-0 overflow-hidden [&>button]:hidden">
          <DialogTitle className="sr-only">{label}</DialogTitle>
          {url && (
            <div
              className="relative w-full flex items-center justify-center bg-(--accent) p-4"
              style={{ minHeight: 200 }}
            >
              {/* ── ✕ custom dans le conteneur ── */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-2 right-2 z-10 flex items-center justify-center rounded-md transition-opacity opacity-80 hover:opacity-100"
                style={{
                  width: 26,
                  height: 26,
                  background: 'rgba(0,0,0,0.5)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <img
                src={url}
                alt={label}
                className="max-w-full h-auto object-contain rounded-sm"
                style={{ maxHeight: '70vh' }}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
