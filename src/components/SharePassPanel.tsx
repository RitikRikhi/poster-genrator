import { useState, type ComponentType } from 'react';
import {
  Check,
  Copy,
  Loader2,
  MessageCircle,
  Share2,
  Smartphone,
} from 'lucide-react';
import type { RenderedPassResult } from '../utils/passRenderer';
import {
  SOCIAL_FORMATS,
  buildShareCaption,
  canNativeShareFile,
  copyImageBlobToClipboard,
  transferPassToPlatform,
  type SocialFormatId,
} from '../utils/socialExport';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

interface SharePassPanelProps {
  pass: RenderedPassResult;
  fullName: string;
  university: string;
  profileLabel?: string | null;
  designation?: string | null;
}

const PLATFORM_BUTTONS: Array<{
  id: SocialFormatId;
  label: string;
  hint: string;
  className: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  {
    id: 'ig-post',
    label: 'IG Post',
    hint: '4:5 PNG',
    className:
      'bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white hover:brightness-110',
    icon: InstagramIcon,
  },
  {
    id: 'ig-story',
    label: 'IG Story',
    hint: '9:16 PNG',
    className:
      'bg-gradient-to-r from-[#c13584] via-[#e1306c] to-[#f77737] text-white hover:brightness-110',
    icon: Smartphone,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: '1:1 PNG',
    className: 'bg-[#0a66c2] text-white hover:bg-[#0959a8]',
    icon: LinkedInIcon,
  },
  {
    id: 'whatsapp-status',
    label: 'WhatsApp Status',
    hint: '9:16 PNG',
    className: 'bg-[#1ea952] text-white hover:bg-[#199146]',
    icon: MessageCircle,
  },
];

export function SharePassPanel({
  pass,
  fullName,
  university,
  profileLabel,
  designation,
}: SharePassPanelProps) {
  const [busyId, setBusyId] = useState<SocialFormatId | 'share' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const handlePlatformClick = async (formatId: SocialFormatId) => {
    setBusyId(formatId);
    try {
      const message = await transferPassToPlatform({
        pass,
        formatId,
        fullName,
        university,
        profileLabel,
        designation,
      });
      showFeedback(message);
    } catch (error) {
      showFeedback(
        error instanceof Error
          ? error.message
          : 'Could not prepare the image for sharing. Please try Download Again.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyCaption = async () => {
    const caption = buildShareCaption(fullName, university, profileLabel, designation);
    try {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      showFeedback('Event caption copied — ready to paste!');
      window.setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      showFeedback('Could not copy caption automatically.');
    }
  };

  const handleCopyImage = async () => {
    const ok = await copyImageBlobToClipboard(pass.blob);
    if (ok) {
      setCopiedImage(true);
      showFeedback('Poster image copied — press Ctrl+V to paste anywhere!');
      window.setTimeout(() => setCopiedImage(false), 2200);
    } else {
      showFeedback('Clipboard image copy is unavailable — use Download Again instead.');
    }
  };

  const handleDirectShare = async () => {
    setBusyId('share');
    try {
      const caption = buildShareCaption(fullName, university, profileLabel, designation);
      const file = new File([pass.blob], pass.filename, { type: 'image/png' });
      await navigator.share({
        title: 'YUVAAN 2026–27 Personalised Poster',
        text: caption,
        files: [file],
      });
      showFeedback('Poster shared!');
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        showFeedback('Direct sharing cancelled or unavailable on this browser.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const nativeShareAvailable = canNativeShareFile(pass.blob, pass.filename);

  return (
    <div className="animate-fade-up mt-4 rounded-xl border border-[#7c294b]/50 bg-[#1a030b]/80 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-condensed text-[11px] font-semibold tracking-[0.1em] text-yuvaan-gold uppercase">
            Share Your Personalised Poster
          </p>
          <p className="font-sans text-[11px] text-[#c9a9b3]">
            Auto-sized for every platform with zero cropping
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyImage}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#7c294b]/60 bg-[#2b0614] px-2.5 py-1 font-sans text-[11px] font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/50 hover:bg-[#3c091d]"
          >
            {copiedImage ? (
              <Check className="h-3 w-3 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3 text-yuvaan-gold" />
            )}
            {copiedImage ? 'Copied' : 'Copy Image'}
          </button>

          <button
            type="button"
            onClick={handleCopyCaption}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#7c294b]/60 bg-[#2b0614] px-2.5 py-1 font-sans text-[11px] font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/50 hover:bg-[#3c091d]"
          >
            {copiedCaption ? (
              <Check className="h-3 w-3 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3 text-yuvaan-gold" />
            )}
            {copiedCaption ? 'Copied' : 'Caption'}
          </button>
        </div>
      </div>

      {/* 4 Branded Platform Transfer Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {PLATFORM_BUTTONS.map(({ id, label, hint, className, icon: Icon }) => {
          const isBusy = busyId === id;
          return (
            <button
              key={id}
              type="button"
              disabled={busyId !== null}
              onClick={() => handlePlatformClick(id)}
              title={`Export & transfer as ${SOCIAL_FORMATS[id].label} (${SOCIAL_FORMATS[id].sublabel})`}
              className={`inline-flex cursor-pointer flex-col items-center justify-center rounded-xl px-3 py-2.5 font-sans shadow-sm transition-all active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 ${className}`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                {isBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Icon className="h-3.5 w-3.5" />
                )}
                {label}
              </span>
              <span className="mt-0.5 text-[10px] font-medium opacity-85">
                {hint}
              </span>
            </button>
          );
        })}
      </div>

      {/* Direct Native Share (mobile & supporting browsers) */}
      {nativeShareAvailable && (
        <button
          type="button"
          disabled={busyId !== null}
          onClick={handleDirectShare}
          className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#8d3358]/60 bg-[#2b0614] px-3 py-2 font-sans text-xs font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/50 hover:bg-[#3d0a1e] disabled:opacity-60"
        >
          {busyId === 'share' ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Share2 className="h-3.5 w-3.5 text-yuvaan-gold" />
          )}
          Share Poster with Any App
        </button>
      )}

      {/* Subtle inline feedback toast */}
      {feedback && (
        <p
          role="status"
          className="mt-2.5 rounded-lg border border-yuvaan-gold/30 bg-[#2c0912] px-3 py-1.5 text-center font-sans text-[11px] font-medium text-yuvaan-gold"
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
