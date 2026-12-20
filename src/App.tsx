import { useCallback, useEffect, useRef, useState } from 'react';
import { CameraModal } from './components/CameraModal';
import { FestivalBackdrop } from './components/FestivalBackdrop';
import { Header } from './components/Header';
import { PassForm, type FormErrors } from './components/PassForm';
import { PassPreview } from './components/PassPreview';
import type { UniversityFontMode } from './components/UniversitySelect';
import {
  PASS_TEMPLATE_CONFIG,
  type PassProfileId,
} from './config/passTemplate';
import {
  DEFAULT_PHOTO_TRANSFORM,
  downloadPassBlob,
  renderPassToPng,
  validatePhotoFile,
  type PhotoTransform,
  type RenderedPassResult,
} from './utils/passRenderer';

export default function App() {
  const [profile, setProfile] = useState<PassProfileId | null>(null);
  const [fullName, setFullName] = useState('');
  const [designation, setDesignation] = useState('');
  const [university, setUniversity] = useState('');
  const [universityFontMode, setUniversityFontMode] =
    useState<UniversityFontMode>('auto');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [photoSize, setPhotoSize] = useState<number | null>(null);
  const [photoTransform, setPhotoTransform] = useState<PhotoTransform>(
    DEFAULT_PHOTO_TRANSFORM
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPass, setGeneratedPass] = useState<RenderedPassResult | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const previewSectionRef = useRef<HTMLDivElement>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement>(null);
  const currentPhotoUrlRef = useRef<string | null>(null);
  const isGeneratingRef = useRef(false);

  useEffect(() => {
    currentPhotoUrlRef.current = photoUrl;
  }, [photoUrl]);

  useEffect(() => {
    return () => {
      if (currentPhotoUrlRef.current) {
        URL.revokeObjectURL(currentPhotoUrlRef.current);
      }
    };
  }, []);

  const invalidateGeneratedPass = useCallback(() => {
    setGeneratedPass(null);
  }, []);

  const handleProfileChange = (nextProfile: PassProfileId) => {
    setProfile(nextProfile);
    setPhotoTransform(DEFAULT_PHOTO_TRANSFORM);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, profile: undefined, general: undefined }));
  };

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, fullName: undefined, general: undefined }));
  };

  const handleDesignationChange = (value: string) => {
    setDesignation(value);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, general: undefined }));
  };

  const handleUniversityChange = (value: string) => {
    setUniversity(value);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, university: undefined, general: undefined }));
  };

  const handleUniversityFontModeChange = (mode: UniversityFontMode) => {
    setUniversityFontMode(mode);
    invalidateGeneratedPass();
  };

  const handleSelectPhoto = (file: File) => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPhotoUrl(nextUrl);
    setPhotoName(file.name);
    setPhotoSize(file.size);
    setPhotoTransform(DEFAULT_PHOTO_TRANSFORM);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, photo: undefined, general: undefined }));
  };

  const handleClearPhoto = () => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setPhotoUrl(null);
    setPhotoName(null);
    setPhotoSize(null);
    setPhotoTransform(DEFAULT_PHOTO_TRANSFORM);
    invalidateGeneratedPass();
    setErrors((prev) => ({ ...prev, photo: undefined, general: undefined }));
  };

  const handlePhotoError = (message: string) => {
    setErrors((prev) => ({ ...prev, photo: message }));
  };

  const handleGenerate = async () => {
    // Synchronous guard prevents rapid double-clicks from spawning parallel canvas renders
    if (isGeneratingRef.current) return;

    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedUniversity = university.trim();

    if (!profile) {
      nextErrors.profile = 'Please select your profile (Participant, Accompanist, or Team Manager).';
    }
    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!trimmedUniversity) {
      nextErrors.university = 'Please select or enter your university name.';
    }
    if (!photoUrl) {
      nextErrors.photo = 'Please upload a photograph for your pass.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    isGeneratingRef.current = true;
    setIsGenerating(true);

    try {
      const result = await renderPassToPng({
        profile: profile!,
        fullName: trimmedName,
        designation: designation.trim() || undefined,
        university: trimmedUniversity,
        universityFontPreset:
          universityFontMode === 'auto' ? undefined : universityFontMode,
        photoUrl: photoUrl!,
        photoTransform,
      });

      setGeneratedPass(result);
      // Immediately download the personalised pass in one click!
      downloadPassBlob(result.blob, result.filename);

      if (window.innerWidth < 1024) {
        window.setTimeout(() => {
          previewSectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 80);
      }
    } catch (error) {
      setErrors({
        general:
          error instanceof Error
            ? error.message
            : 'Something went wrong while generating your pass. Please try again.',
      });
    } finally {
      isGeneratingRef.current = false;
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedPass) return;
    downloadPassBlob(generatedPass.blob, generatedPass.filename);
  };

  const handleReset = () => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setProfile(null);
    setFullName('');
    setDesignation('');
    setUniversity('');
    setUniversityFontMode('auto');
    setPhotoUrl(null);
    setPhotoName(null);
    setPhotoSize(null);
    setPhotoTransform(DEFAULT_PHOTO_TRANSFORM);
    setErrors({});
    setGeneratedPass(null);
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <FestivalBackdrop />
      <Header />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Compact Page Title */}
        <div className="mb-7 text-center sm:mb-9">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-yuvaan-ivory sm:text-4xl">
            Digital Attendee Pass Generator
          </h1>
          <p className="mx-auto mt-2 max-w-xl font-sans text-sm font-normal text-[#d9beb6] sm:text-base">
            Create your personalised{' '}
            <strong className="font-semibold text-yuvaan-gold">YUVAAN 2026–27</strong>{' '}
            pass in under 30 seconds — enter your details, upload your photo, and download.
          </p>
        </div>

        {/* Two-Column Main Workspace (stacks on mobile/tablet) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <PassForm
              profile={profile}
              fullName={fullName}
              designation={designation}
              university={university}
              universityFontMode={universityFontMode}
              photoUrl={photoUrl}
              photoName={photoName}
              photoSize={photoSize}
              errors={errors}
              isGenerating={isGenerating}
              nameInputRef={nameInputRef}
              onProfileChange={handleProfileChange}
              onFullNameChange={handleFullNameChange}
              onDesignationChange={handleDesignationChange}
              onUniversityChange={handleUniversityChange}
              onUniversityFontModeChange={handleUniversityFontModeChange}
              onSelectPhoto={handleSelectPhoto}
              onClearPhoto={handleClearPhoto}
              onPhotoError={handlePhotoError}
              onOpenCamera={() => setIsCameraOpen(true)}
              onSubmit={handleGenerate}
            />
          </div>

          <div ref={previewSectionRef} className="lg:col-span-7">
            <PassPreview
              profile={profile}
              fullName={fullName}
              designation={designation}
              university={university}
              universityFontMode={universityFontMode}
              photoUrl={photoUrl}
              photoTransform={photoTransform}
              generatedPass={generatedPass}
              isGenerating={isGenerating}
              onPhotoTransformChange={setPhotoTransform}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 mt-10 border-t border-[#7c294b]/45 bg-[#160106]/82 py-5 text-center backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-normal text-[#d8b7c3]">
            YUVAAN 2026–27 · AIU&apos;s 40th Inter-University North Zone Youth Festival ·
            Hosted by CGC University, Mohali
          </p>
          {PASS_TEMPLATE_CONFIG.isPlaceholderTemplate && (
            <p className="mt-1 text-[11px] text-[#ad8a96]">
              Replaceable template mode: drop the final artwork at{' '}
              <code className="rounded bg-[#2b0513] px-1 py-0.5 text-yuvaan-gold/90 ring-1 ring-[#7c294b]/55">
                public/templates/pass-template.png
              </code>{' '}
              and fine-tune coordinates in{' '}
              <code className="rounded bg-[#2b0513] px-1 py-0.5 text-yuvaan-gold/90 ring-1 ring-[#7c294b]/55">
                src/config/passTemplate.ts
              </code>
              .
            </p>
          )}
        </div>
      </footer>
      {/* Native camera/gallery fallback for older mobile browsers */}
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="user"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          const validationError = validatePhotoFile(file);
          if (validationError) {
            handlePhotoError(validationError);
            return;
          }
          handleSelectPhoto(file);
        }}
      />

      {/* Full-viewport Live Selfie Camera Modal (rendered outside blurred cards) */}
      {isCameraOpen && (
        <CameraModal
          onCapture={(file) => {
            const validationError = validatePhotoFile(file);
            if (validationError) {
              handlePhotoError(validationError);
              return;
            }
            handleSelectPhoto(file);
          }}
          onClose={() => setIsCameraOpen(false)}
          onFallbackToFileInput={() => nativeCameraInputRef.current?.click()}
        />
      )}
    </div>
  );
}
