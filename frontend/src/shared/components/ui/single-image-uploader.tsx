import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, ImagePlus, RefreshCw, Trash2 } from 'lucide-react';

interface SingleImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  onFileChange?: (file: File | null) => void;
}

export function SingleImageUploader({ value, onChange, onFileChange }: SingleImageUploaderProps) {
  const { i18n } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    onFileChange?.(file);
    const reader = new FileReader();
    reader.onload = ev => onChange(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        style={{ display: 'none' }}
      />

      {!value && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          style={{
            border: isDragOver
              ? '1px dashed var(--primary)'
              : '1px dashed var(--primary)',
            borderRadius: 'var(--radius)',
            padding: '28px 20px',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '10px',
            background: isDragOver ? 'var(--badge-active-bg)' : 'var(--background)',
            transition: 'all 0.2s',
          }}
        >
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: 'var(--badge-active-bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Upload className="h-5 w-5 text-(--primary)" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p className="text-sm font-semibold text-(--foreground) m-0">
              {i18n.t('customNotifications.dropImageHere')}
            </p>
            <p className="text-[11px] text-(--muted-foreground) m-0 mt-1">
              {i18n.t('customNotifications.dropImageHint')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{
              background: 'var(--accent)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '7px 18px',
              color: 'var(--foreground)',
              fontFamily: 'var(--font)', fontWeight: 600, fontSize: '12px',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--primary)';
              e.currentTarget.style.color = 'var(--primary)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.color = 'var(--foreground)';
            }}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            {i18n.t('customNotifications.chooseImage')}
          </button>
        </div>
      )}

      {value && (
        <div
          onMouseEnter={() => setIsHoveringImage(true)}
          onMouseLeave={() => setIsHoveringImage(false)}
          style={{
            position: 'relative',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            background: 'var(--muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
            minHeight: 80,
          }}
        >
          <img
            src={value}
            alt=""
            style={{
              maxWidth: '100%',
              maxHeight: 260,
              objectFit: 'contain',
              borderRadius: 'var(--radius)',
              display: 'block',
            }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0.3'; }}
          />
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'var(--overlay-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 10, opacity: isHoveringImage ? 1 : 0, transition: 'opacity 0.2s',
            }}
          >
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '6px 12px',
                color: 'var(--foreground)',
                fontFamily: 'var(--font)', fontWeight: 600, fontSize: '12px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 5,
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.color = 'var(--primary)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--foreground)';
              }}
            >
              <RefreshCw className="h-3 w-3" />
              {i18n.t('customNotifications.changeImage')}
            </button>
            <button
              type="button"
              onClick={() => { onChange(''); onFileChange?.(null); }}
              style={{
                background: 'var(--destructive)',
                border: 'none',
                borderRadius: 'var(--radius)',
                padding: '6px 12px',
                color: 'var(--destructive-foreground)',
                fontFamily: 'var(--font)', fontWeight: 600, fontSize: '12px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 5,
              }}
            >
              <Trash2 className="h-3 w-3" />
              {i18n.t('customNotifications.removeImage')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
