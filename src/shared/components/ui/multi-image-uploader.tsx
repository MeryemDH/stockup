import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, ImagePlus, X } from 'lucide-react';
import fallback from '@assets/fallback.svg';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  useSortable,
  arrayMove
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { showErrorNotification } from '@shared/helpers/show-notification.helper';
import { Button } from './button';
import { Image } from './image';

interface MultiImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  onFilesChange?: (files: File[]) => void;
  invalid?: boolean;
  maxImages?: number;
}

function SortableImageCard({
  url,
  index,
  onRemove
}: {
  url: string;
  index: number;
  onRemove: () => void;
}) {
  const { i18n } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: url });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="sortable-image-card relative rounded-lg overflow-hidden border border-border group"
    >
      <Image
        src={url}
        fallbackSrc={fallback}
        alt={`Image ${index + 1}`}
        className="w-full h-20 object-cover"
      />
      {index === 0 && (
        <span className="absolute top-1 left-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full gradient-primary text-(--primary-foreground)">
          {i18n.t('images.principal')}
        </span>
      )}
      <div
        {...listeners}
        className="drag-hint absolute bottom-1 left-1/2 -translate-x-1/2 bg-(--background)/80 rounded px-1 py-0.5 cursor-grab text-(--muted-foreground)"
      >
        ⠿
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute top-1 right-1 bg-(--background)/70 border-none rounded-full w-5 h-5 flex items-center justify-center text-(--foreground) hover:bg-(--destructive)/80 transition-colors cursor-pointer"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}

export function MultiImageUploader({
  value,
  onChange,
  onFilesChange,
  invalid,
  maxImages = 5
}: MultiImageUploaderProps) {
  const { i18n } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const filesByUrlRef = useRef<Map<string, File>>(new Map());
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const emitFiles = (nextUrls: string[]) => {
    if (!onFilesChange) return;
    const orderedFiles = nextUrls
      .map((url) => filesByUrlRef.current.get(url))
      .filter((file): file is File => Boolean(file));
    onFilesChange(orderedFiles);
  };

  const processFiles = (files: File[]) => {
    const remaining = maxImages - value.length;
    const toProcess = files.slice(0, remaining);
    const newUrls: string[] = [];

    toProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const url = ev.target?.result as string;
        newUrls.push(url);
        filesByUrlRef.current.set(url, file);
        if (newUrls.length === toProcess.length) {
          const nextUrls = [...value, ...newUrls];
          onChange(nextUrls);
          emitFiles(nextUrls);
        }
      };
      reader.readAsDataURL(file);
    });

    if (files.length > remaining) {
      showErrorNotification(
        i18n.t('images.limitWarning', { n: remaining, max: maxImages })
      );
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith('image/')
    );
    if (files.length > 0) processFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    processFiles(Array.from(e.target.files));
    e.target.value = '';
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = value.indexOf(active.id as string);
      const newIndex = value.indexOf(over.id as string);
      const nextUrls = arrayMove(value, oldIndex, newIndex);
      onChange(nextUrls);
      emitFiles(nextUrls);
    }
  };

  const handleRemove = (index: number) => {
    const urlToRemove = value[index];
    if (urlToRemove) {
      filesByUrlRef.current.delete(urlToRemove);
    }
    const nextUrls = value.filter((_, i) => i !== index);
    onChange(nextUrls);
    emitFiles(nextUrls);
  };

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileInput}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className="flex flex-col items-center gap-3 rounded-xl border-1 border-dashed p-8 transition-all border-(--primary) mt-4"
        style={{
          ...(isDragOver
            ? { borderColor: 'var(--primary)' }
            : invalid
              ? { borderColor: 'var(--destructive)' }
              : {}),
          background: isDragOver
            ? 'var(--badge-active-bg)'
            : 'var(--background)'
        }}
      >
        <div
          className="h-12 w-12 rounded-full flex items-center justify-center"
          style={{ background: 'var(--muted)' }}
        >
          <Upload className="h-5 w-5 text-(--muted-foreground)" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-(--foreground)">
            {i18n.t('images.dropZone')}
          </p>
          <p className="text-xs text-(--muted-foreground) mt-1">
            PNG, JPG, WEBP · Max {maxImages} images
          </p>
        </div>
        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={value.length >= maxImages}
          className="flex items-center gap-2 rounded-xl border border-(--primary)/30 px-5 py-2 text-[13px] font-semibold transition-all hover:border-(--primary) hover:text-(--primary) disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'var(--accent)',
            color: 'var(--foreground)'
          }}
        >
          <ImagePlus className="h-4 w-4" />
          {i18n.t('images.choose')}
        </Button>
        {value.length > 0 && (
          <p className="text-xs text-(--muted-foreground)">
            {value.length} / {maxImages}
          </p>
        )}
      </div>

      {value.length > 0 && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={value} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-4 gap-2">
              {value.map((url, index) => (
                <SortableImageCard
                  key={url}
                  url={url}
                  index={index}
                  onRemove={() => handleRemove(index)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
