import { useEffect, useMemo, useRef, type ChangeEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { cn } from '../../crm/common/lib/cn';

export type ImageUploadProps = {
  imageUrls: string[];
  pendingFiles: File[];
  onImageUrlsChange: (urls: string[]) => void;
  onPendingFilesChange: (files: File[]) => void;
  maxImages?: number;
  hint?: string;
  className?: string;
};

export function ImageUpload({
  imageUrls,
  pendingFiles,
  onImageUrlsChange,
  onPendingFilesChange,
  maxImages = 24,
  hint,
  className,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pendingPreviews = useMemo(
    () =>
      pendingFiles.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      })),
    [pendingFiles],
  );

  useEffect(() => {
    return () => {
      for (const item of pendingPreviews) URL.revokeObjectURL(item.url);
    };
  }, [pendingPreviews]);

  const totalCount = imageUrls.length + pendingFiles.length;
  const atLimit = totalCount >= maxImages;

  function onFilesPicked(event: ChangeEvent<HTMLInputElement>) {
    const list = event.target.files;
    if (!list?.length) return;
    const room = Math.max(0, maxImages - totalCount);
    const next = Array.from(list).slice(0, room);
    if (next.length) onPendingFilesChange([...pendingFiles, ...next]);
    event.target.value = '';
  }

  function removeSavedUrl(url: string) {
    onImageUrlsChange(imageUrls.filter((u) => u !== url));
  }

  function removePendingFile(file: File) {
    onPendingFilesChange(pendingFiles.filter((f) => f !== file));
  }

  const defaultHint = totalCount
    ? `${totalCount} photo${totalCount === 1 ? '' : 's'} — new files upload when you save.`
    : 'Add photos. The first image is the cover on the website.';

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex flex-wrap gap-2.5" role="list" aria-label="Uploaded images">
        {imageUrls.map((url) => (
          <div
            key={url}
            role="listitem"
            className="relative h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-[10px] border border-crm-border bg-slate-100"
          >
            <img src={url} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              aria-label="Remove photo"
              className="absolute right-1 top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
              onClick={() => removeSavedUrl(url)}
            >
              <X size={14} aria-hidden />
            </button>
          </div>
        ))}
        {pendingPreviews.map(({ file, url }) => (
          <div
            key={`${file.name}-${file.lastModified}`}
            role="listitem"
            className="relative h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-[10px] border border-crm-border bg-slate-100"
          >
            <img src={url} alt="" className="h-full w-full object-cover" />
            <span className="absolute bottom-1 left-1 rounded bg-crm-primary px-1 py-px text-[0.62rem] font-bold uppercase tracking-wide text-white">
              New
            </span>
            <button
              type="button"
              aria-label="Remove queued photo"
              className="absolute right-1 top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
              onClick={() => removePendingFile(file)}
            >
              <X size={14} aria-hidden />
            </button>
          </div>
        ))}
        {!atLimit ? (
          <button
            type="button"
            aria-label="Add photos"
            className="flex h-[4.5rem] w-24 shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border border-dashed border-crm-border bg-slate-50 text-xs font-semibold text-crm-muted hover:border-slate-400 hover:bg-slate-100 hover:text-crm-text"
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus size={22} strokeWidth={2} aria-hidden />
            <span>Add</span>
          </button>
        ) : null}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={onFilesPicked}
      />
      <p className="text-sm text-crm-muted">
        {hint ?? defaultHint}
        {atLimit ? ` Maximum ${maxImages} images.` : ''}
      </p>
    </div>
  );
}