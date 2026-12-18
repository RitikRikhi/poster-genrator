import type { FormEvent, RefObject } from 'react';
import { ArrowRight, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { PASS_TEMPLATE_CONFIG } from '../config/passTemplate';
import { PhotoUploader } from './PhotoUploader';
import {
  UniversitySelect,
  type UniversityFontMode,
} from './UniversitySelect';

export interface FormErrors {
  fullName?: string;
  university?: string;
  photo?: string;
  general?: string;
}

interface PassFormProps {
  fullName: string;
  university: string;
  universityFontMode: UniversityFontMode;
  photoUrl: string | null;
  photoName: string | null;
  photoSize: number | null;
  errors: FormErrors;
  isGenerating: boolean;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onFullNameChange: (value: string) => void;
  onUniversityChange: (value: string) => void;
  onUniversityFontModeChange: (mode: UniversityFontMode) => void;
  onSelectPhoto: (file: File) => void;
  onClearPhoto: () => void;
  onPhotoError: (message: string) => void;
  onOpenCamera: () => void;
  onSubmit: () => void;
}

export function PassForm({
  fullName,
  university,
  universityFontMode,
  photoUrl,
  photoName,
  photoSize,
  errors,
  isGenerating,
  nameInputRef,
  onFullNameChange,
  onUniversityChange,
  onUniversityFontModeChange,
  onSelectPhoto,
  onClearPhoto,
  onPhotoError,
  onOpenCamera,
  onSubmit,
}: PassFormProps) {
  const { maxNameLength } = PASS_TEMPLATE_CONFIG.validation;

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section
      aria-labelledby="form-heading"
      className="yuvaan-card rounded-2xl p-5 sm:p-7"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-yuvaan-magenta/18 px-3 py-0.5 font-condensed text-[11px] font-semibold tracking-[0.1em] text-[#ffa3cc] ring-1 ring-yuvaan-magenta/35 uppercase">
          Step 1 of 2
        </span>
        <h2
          id="form-heading"
          className="mt-2 font-display text-xl font-semibold tracking-tight text-yuvaan-ivory sm:text-2xl"
        >
          Enter Your Details
        </h2>
        <p className="mt-1 font-sans text-sm font-normal text-yuvaan-muted">
          Enter your name, select your university, and upload a clear photo.
        </p>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
        {/* Full Name */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="yuvaan-full-name"
              className="font-sans text-sm font-semibold text-yuvaan-ivory"
            >
              Full Name <span className="text-yuvaan-orange">*</span>
            </label>
            <span className="text-[11px] text-[#c9a9b3]">
              {fullName.length}/{maxNameLength}
            </span>
          </div>
          <input
            ref={nameInputRef}
            id="yuvaan-full-name"
            type="text"
            autoComplete="name"
            maxLength={maxNameLength}
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
            placeholder="Enter your full name"
            disabled={isGenerating}
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full rounded-xl border bg-yuvaan-well/90 px-3.5 py-3 font-sans text-sm text-yuvaan-ivory placeholder:text-[#a88692] transition-colors focus:border-yuvaan-orange focus:ring-2 focus:ring-yuvaan-orange/25 focus:outline-none disabled:opacity-60 ${
              errors.fullName
                ? 'border-rose-400/80 bg-rose-950/35'
                : 'border-[#7c294b]/65'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* University (Searchable Combobox + Auto-Matched Font Style) */}
        <UniversitySelect
          value={university}
          fontMode={universityFontMode}
          error={errors.university}
          disabled={isGenerating}
          onChange={onUniversityChange}
          onFontModeChange={onUniversityFontModeChange}
        />

        {/* Upload Photograph */}
        <PhotoUploader
          photoUrl={photoUrl}
          photoName={photoName}
          photoSize={photoSize}
          error={errors.photo ?? null}
          disabled={isGenerating}
          onSelectPhoto={onSelectPhoto}
          onClearPhoto={onClearPhoto}
          onError={onPhotoError}
          onOpenCamera={onOpenCamera}
        />

        {/* General generation / export error */}
        {errors.general && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/40 bg-rose-950/45 px-3.5 py-2.5 text-xs font-medium text-rose-200"
          >
            {errors.general}
          </div>
        )}

        {/* Primary Action — Rich Velvet Ruby-Crimson CTA */}
        <button
          type="submit"
          disabled={isGenerating}
          className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#b01830] via-[#8f1025] to-[#740c1d] px-6 py-3.5 font-sans text-sm font-semibold tracking-[0.01em] text-white shadow-[0_10px_26px_-8px_rgba(176,24,48,0.65),inset_0_1px_0_rgba(255,182,193,0.32)] ring-1 ring-[#ff6b81]/45 transition-all duration-200 hover:-translate-y-[1px] hover:from-[#c41c36] hover:via-[#a1132a] hover:to-[#840e21] hover:shadow-[0_14px_32px_-8px_rgba(196,28,54,0.8),inset_0_1px_0_rgba(255,200,210,0.42)] hover:ring-[#ff8598]/60 active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-white" />
              <span>Generating Your Pass…</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-[#ffd2d9]" />
              <span>Generate My Pass</span>
              <ArrowRight className="h-4 w-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        {/* Privacy note */}
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#cfaea5]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          Processed locally in your browser — never uploaded or stored.
        </p>
      </form>
    </section>
  );
}
