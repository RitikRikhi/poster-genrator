import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Camera, ImagePlus, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { PASS_TEMPLATE_CONFIG } from '../config/passTemplate';
import { validatePhotoFile } from '../utils/passRenderer';

interface PhotoUploaderProps {
  photoUrl: string | null;
  photoName: string | null;
  photoSize: number | null;
  error: string | null;
  disabled?: boolean;
  onSelectPhoto: (file: File) => void;
  onClearPhoto: () => void;
  onError: (message: string) => void;
  onOpenCamera: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PhotoUploader({
  photoUrl,
  photoName,
  photoSize,
  error,
  disabled = false,
  onSelectPhoto,
  onClearPhoto,
  onError,
  onOpenCamera,
}: PhotoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const validationError = validatePhotoFile(file);
    if (validationError) {
      onError(validationError);
      return;
    }
    onSelectPhoto(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    handleFile(event.dataTransfer.files?.[0]);
  };

  const openFilePicker = () => {
    if (!disabled) fileInputRef.current?.click();
  };

  const openCamera = () => {
    if (!disabled) onOpenCamera();
  };

  const maxMB = PASS_TEMPLATE_CONFIG.validation.maxFileSizeMB;

  return (
    <div>
      <label
        htmlFor="yuvaan-photo-upload"
        className="mb-1.5 block font-sans text-sm font-semibold text-yuvaan-ivory"
      >
        Upload Photograph <span className="text-yuvaan-orange">*</span>
      </label>

      {/* Gallery / File Picker */}
      <input
        ref={fileInputRef}
        id="yuvaan-photo-upload"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        className="sr-only"
        disabled={disabled}
      />

      {photoUrl ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex items-center gap-3.5 rounded-xl border bg-yuvaan-well/90 p-3 transition-colors ${
            isDragging
              ? 'border-yuvaan-orange bg-yuvaan-orange/12'
              : error
                ? 'border-rose-400/80'
                : 'border-[#6d2822]/75'
          }`}
        >
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-yuvaan-gold/30 bg-[#140202]">
            <img
              src={photoUrl}
              alt="Uploaded participant preview"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-yuvaan-ivory">
              {photoName ?? 'Uploaded photo'}
            </p>
            <p className="text-xs text-yuvaan-muted">
              {photoSize ? formatBytes(photoSize) : 'Ready'} · Replace or retake anytime
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={openFilePicker}
                disabled={disabled}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-yuvaan-gold/35 bg-[#360b08] px-2.5 py-1 text-xs font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/65 hover:bg-[#47100c] disabled:opacity-50"
              >
                <RefreshCw className="h-3 w-3 text-yuvaan-gold" />
                Replace
              </button>
              <button
                type="button"
                onClick={openCamera}
                disabled={disabled}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-yuvaan-magenta/45 bg-[#36081a] px-2.5 py-1 text-xs font-semibold text-yuvaan-ivory transition-colors hover:border-[#ff9cc9]/70 hover:bg-[#490c24] disabled:opacity-50"
              >
                <Camera className="h-3 w-3 text-[#ff9cc9]" />
                Retake Selfie
              </button>
              <button
                type="button"
                onClick={onClearPhoto}
                disabled={disabled}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#cbaaa2] transition-colors hover:bg-rose-500/15 hover:text-rose-200 disabled:opacity-50"
              >
                <Trash2 className="h-3 w-3" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-xl border-2 border-dashed p-3.5 transition-all ${
            isDragging
              ? 'border-yuvaan-orange bg-yuvaan-orange/12'
              : error
                ? 'border-rose-400/80 bg-rose-950/35'
                : 'border-[#7c294b]/70 bg-yuvaan-well/80'
          } ${disabled ? 'pointer-events-none opacity-60' : ''}`}
        >
          {isDragging ? (
            <div className="flex flex-col items-center justify-center py-5 text-center">
              <UploadCloud className="mb-2 h-7 w-7 text-yuvaan-gold" />
              <p className="text-sm font-semibold text-yuvaan-ivory">
                Drop your photo here
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                {/* Browse Device / Gallery */}
                <button
                  type="button"
                  onClick={openFilePicker}
                  disabled={disabled}
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#7c294b]/55 bg-[#2a0514]/80 px-3 py-4 text-center transition-all hover:border-yuvaan-gold/55 hover:bg-[#3a081d] disabled:opacity-60"
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#3f0a21] text-yuvaan-gold ring-1 ring-[#a3386a]/45 transition-colors group-hover:bg-[#520d2a]">
                    <ImagePlus className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-sans text-xs font-semibold text-yuvaan-ivory">
                    Choose File
                  </span>
                  <span className="mt-0.5 font-sans text-[10px] text-[#c7a5b0]">
                    From gallery
                  </span>
                </button>

                {/* Click Selfie (Live Camera) */}
                <button
                  type="button"
                  onClick={openCamera}
                  disabled={disabled}
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#9d3162]/55 bg-[#310619]/85 px-3 py-4 text-center transition-all hover:border-[#ff8ec0]/65 hover:bg-[#450923] disabled:opacity-60"
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#a5134d] to-[#e06a26] text-white shadow-sm transition-transform group-hover:scale-105">
                    <Camera className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-sans text-xs font-semibold text-yuvaan-ivory">
                    Click Selfie
                  </span>
                  <span className="mt-0.5 font-sans text-[10px] text-[#c7a5b0]">
                    Open camera
                  </span>
                </button>
              </div>

              <p className="mt-2.5 text-center font-sans text-[11px] text-yuvaan-muted">
                Or drag &amp; drop a photo here · JPG, PNG, WebP (max {maxMB} MB)
              </p>
            </>
          )}
        </div>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
