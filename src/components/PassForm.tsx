import type { FormEvent, RefObject } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Crown,
  Loader2,
  Mic2,
  Music2,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  PASS_PROFILES,
  PASS_TEMPLATE_CONFIG,
  type PassProfileId,
} from '../config/passTemplate';
import { PhotoUploader } from './PhotoUploader';
import {
  UniversitySelect,
  type UniversityFontMode,
} from './UniversitySelect';

export interface FormErrors {
  profile?: string;
  fullName?: string;
  university?: string;
  photo?: string;
  general?: string;
}

interface PassFormProps {
  profile: PassProfileId | null;
  fullName: string;
  designation: string;
  university: string;
  universityFontMode: UniversityFontMode;
  photoUrl: string | null;
  photoName: string | null;
  photoSize: number | null;
  errors: FormErrors;
  isGenerating: boolean;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onProfileChange: (profile: PassProfileId) => void;
  onFullNameChange: (value: string) => void;
  onDesignationChange: (value: string) => void;
  onUniversityChange: (value: string) => void;
  onUniversityFontModeChange: (mode: UniversityFontMode) => void;
  onSelectPhoto: (file: File) => void;
  onClearPhoto: () => void;
  onPhotoError: (message: string) => void;
  onOpenCamera: () => void;
  onSubmit: () => void;
}

const PROFILE_ICONS: Record<PassProfileId, typeof Users> = {
  participant: Award,
  'student-accompanist': Music2,
  'professional-accompanist': Briefcase,
  'team-manager': Users,
  director: Crown,
  host: Mic2,
  organiser: Shield,
};

export function PassForm({
  profile,
  fullName,
  designation,
  university,
  universityFontMode,
  photoUrl,
  photoName,
  photoSize,
  errors,
  isGenerating,
  nameInputRef,
  onProfileChange,
  onFullNameChange,
  onDesignationChange,
  onUniversityChange,
  onUniversityFontModeChange,
  onSelectPhoto,
  onClearPhoto,
  onPhotoError,
  onOpenCamera,
  onSubmit,
}: PassFormProps) {
  const { maxNameLength, maxDesignationLength } = PASS_TEMPLATE_CONFIG.validation;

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
          Choose your profile, enter your details, and upload a clear photo.
        </p>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
        {/* Profile / Role Selector (Required — 7 Options) */}
        <div>
          <label className="mb-2 block font-sans text-sm font-semibold text-yuvaan-ivory">
            Select Your Profile <span className="text-yuvaan-orange">*</span>
          </label>
          <div
            role="radiogroup"
            aria-label="Select your YUVAAN profile"
            className="grid grid-cols-2 gap-2.5"
          >
            {PASS_PROFILES.map((item, idx) => {
              const Icon = PROFILE_ICONS[item.id];
              const isSelected = profile === item.id;
              const isTeamManager = item.id === 'team-manager';
              const isOddLast =
                idx === PASS_PROFILES.length - 1 &&
                PASS_PROFILES.length % 2 === 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isGenerating}
                  onClick={() => onProfileChange(item.id)}
                  className={`group relative flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all disabled:opacity-60 ${
                    isOddLast ? 'col-span-2 items-center' : ''
                  } ${
                    isSelected
                      ? isTeamManager
                        ? 'border-[#ff7f9d] bg-gradient-to-br from-[#6e0f2e]/95 to-[#41071a]/95 shadow-[0_6px_18px_-8px_rgba(235,60,110,0.65)] ring-1 ring-[#ff9cb4]/50'
                        : 'border-yuvaan-gold/80 bg-[#3d0a1f]/95 shadow-[0_6px_18px_-8px_rgba(247,169,40,0.45)] ring-1 ring-yuvaan-gold/40'
                      : errors.profile
                        ? 'border-rose-400/65 bg-yuvaan-well/80 hover:border-rose-300'
                        : 'border-[#7c294b]/60 bg-yuvaan-well/80 hover:border-[#b44372]/80 hover:bg-[#310718]/85'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? isTeamManager
                          ? 'bg-[#b01830] text-white'
                          : 'bg-yuvaan-gold/20 text-yuvaan-gold'
                        : 'bg-[#36081a] text-[#cfa8b6] group-hover:text-yuvaan-gold'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1 pr-3">
                    <p
                      className={`font-sans text-[12px] leading-snug font-semibold ${
                        isSelected ? 'text-white' : 'text-yuvaan-ivory'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-[10px] text-[#bda0ab]">
                      {item.description}
                    </p>
                  </div>
                  {isSelected && (
                    <span
                      className={`absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full ${
                        isTeamManager
                          ? 'bg-white text-[#8f1025]'
                          : 'bg-yuvaan-gold text-[#1a0106]'
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {errors.profile && (
            <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
              {errors.profile}
            </p>
          )}
        </div>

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

        {/* Designation (Optional — pass dynamically adjusts spacing when filled) */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="yuvaan-designation"
              className="flex items-center gap-2 font-sans text-sm font-semibold text-yuvaan-ivory"
            >
              <span>Designation</span>
              <span className="rounded bg-[#390a1d] px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#d4b0bc] ring-1 ring-[#7c294b]/55">
                Optional
              </span>
            </label>
            <span className="text-[11px] text-[#c9a9b3]">
              {designation.length}/{maxDesignationLength}
            </span>
          </div>
          <input
            id="yuvaan-designation"
            type="text"
            autoComplete="organization-title"
            maxLength={maxDesignationLength}
            value={designation}
            onChange={(e) => onDesignationChange(e.target.value)}
            placeholder="e.g. Vocalist, Cultural Secretary, HOD"
            disabled={isGenerating}
            className="w-full rounded-xl border border-[#7c294b]/65 bg-yuvaan-well/90 px-3.5 py-3 font-sans text-sm text-yuvaan-ivory placeholder:text-[#a88692] transition-colors focus:border-yuvaan-orange focus:ring-2 focus:ring-yuvaan-orange/25 focus:outline-none disabled:opacity-60"
          />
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
              <span>Generating Your Poster…</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-[#ffd2d9]" />
              <span>Generate &amp; Download Poster</span>
              <ArrowRight className="h-4 w-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        {/* Privacy note */}
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#cfaea5]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          One-click PNG download · Processed locally, nothing stored.
        </p>
      </form>
    </section>
  );
}
