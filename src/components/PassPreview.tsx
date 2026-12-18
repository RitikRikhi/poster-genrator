import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, RotateCcw, UserRound } from 'lucide-react';
import { PASS_TEMPLATE_CONFIG } from '../config/passTemplate';
import {
  UNIVERSITY_FONT_PRESETS,
  resolveUniversityFontPreset,
} from '../data/universities';
import type { RenderedPassResult } from '../utils/passRenderer';
import { SharePassPanel } from './SharePassPanel';
import type { UniversityFontMode } from './UniversitySelect';

interface PassPreviewProps {
  fullName: string;
  university: string;
  universityFontMode: UniversityFontMode;
  photoUrl: string | null;
  generatedPass: RenderedPassResult | null;
  isGenerating: boolean;
  onDownload: () => void;
  onReset: () => void;
}

export function PassPreview({
  fullName,
  university,
  universityFontMode,
  photoUrl,
  generatedPass,
  isGenerating,
  onDownload,
  onReset,
}: PassPreviewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(440);
  const [aspectRatio, setAspectRatio] = useState(
    PASS_TEMPLATE_CONFIG.fallbackWidth / PASS_TEMPLATE_CONFIG.fallbackHeight
  );
  const [templateFailed, setTemplateFailed] = useState(false);

  // Track rendered preview width so percentage-based font sizes match Canvas export exactly
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [generatedPass]);

  const {
    slots,
    headline,
    ribbonBadge,
    placeholderDivider,
    isPlaceholderTemplate,
    templateUrl,
  } = PASS_TEMPLATE_CONFIG;

  const trimmedName = fullName.trim();
  const trimmedUniversity = university.trim();

  const uniPreset =
    universityFontMode === 'auto'
      ? resolveUniversityFontPreset(trimmedUniversity)
      : UNIVERSITY_FONT_PRESETS[universityFontMode];

  const computeFontSize = (
    text: string,
    maxPct: number,
    minPct: number,
    softThreshold: number
  ) => {
    const basePx = (maxPct / 100) * stageWidth;
    const minPx = (minPct / 100) * stageWidth;
    if (!text || text.length <= softThreshold) return basePx;
    const shrinkRatio = Math.min(1, softThreshold / text.length);
    return Math.max(minPx, basePx * (0.45 + 0.55 * shrinkRatio));
  };

  // Compute CSS clip-path matching Canvas polygon bevel pixel-for-pixel
  const slotWidthPx = (slots.photo.width / 100) * stageWidth;
  const chamferPx =
    slots.photo.shape === 'octagon'
      ? ((slots.photo.chamferPercent ?? 10.6) / 100) * slotWidthPx
      : 0;

  const photoClipPath =
    slots.photo.shape === 'octagon'
      ? `polygon(${chamferPx}px 0, calc(100% - ${chamferPx}px) 0, 100% ${chamferPx}px, 100% calc(100% - ${chamferPx}px), calc(100% - ${chamferPx}px) 100%, ${chamferPx}px 100%, 0 calc(100% - ${chamferPx}px), 0 ${chamferPx}px)`
      : undefined;

  const photoBorderRadius =
    slots.photo.shape === 'circle'
      ? '9999px'
      : slots.photo.shape === 'rounded'
        ? `${slots.photo.borderRadiusPercent}% / ${(slots.photo.borderRadiusPercent * slots.photo.width) / slots.photo.height}%`
        : '0px';

  const photoBorderPx = slots.photo.borderWidthPercent
    ? Math.max(1, (slots.photo.borderWidthPercent / 100) * stageWidth)
    : 0;

  return (
    <section
      aria-labelledby="preview-heading"
      className="yuvaan-card rounded-2xl p-5 sm:p-7"
    >
      {/* Top Status Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-condensed text-[11px] font-semibold tracking-[0.1em] uppercase ring-1 ${
              generatedPass
                ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/35'
                : 'bg-[#3c071b] text-[#f0c7d9] ring-[#9d3162]/55'
            }`}
          >
            {generatedPass ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Ready to Download
              </>
            ) : (
              'Live Preview'
            )}
          </span>
          <h2
            id="preview-heading"
            className="mt-2 font-display text-xl font-semibold tracking-tight text-yuvaan-ivory sm:text-2xl"
          >
            {generatedPass ? 'Your YUVAAN Pass Is Ready!' : 'Pass Preview'}
          </h2>
        </div>

        {generatedPass && (
          <span className="rounded-lg bg-yuvaan-well px-2.5 py-1 font-condensed text-xs font-semibold tracking-[0.06em] text-yuvaan-gold ring-1 ring-yuvaan-gold/30 uppercase">
            {generatedPass.width} × {generatedPass.height} PNG
          </span>
        )}
      </div>

      {/* Preview Stage */}
      <div className="preview-mat flex flex-col items-center justify-center rounded-xl border border-[#7c294b]/55 p-4 sm:p-6">
        <div
          className="relative w-full max-w-[460px] overflow-hidden rounded-lg bg-[#1c020a] shadow-[0_22px_50px_-14px_rgba(0,0,0,0.85)] ring-1 ring-yuvaan-gold/25"
          style={{ aspectRatio: String(aspectRatio) }}
        >
          {generatedPass ? (
            <img
              src={generatedPass.dataUrl}
              alt={`Generated YUVAAN 2026–27 pass for ${trimmedName || 'attendee'}`}
              className="animate-fade-up block h-full w-full object-contain"
            />
          ) : (
            <div ref={stageRef} className="relative h-full w-full select-none">
              {/* Official Designer Template Artwork */}
              {templateFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#faf7f4] p-6 text-center text-sm text-[#6d5c57]">
                  <p className="font-semibold text-[#5e0902]">
                    Pass template could not be loaded.
                  </p>
                  <p className="mt-1 text-xs">
                    Ensure <code>{templateUrl}</code> exists in your <code>public</code> folder.
                  </p>
                </div>
              ) : (
                <img
                  src={templateUrl}
                  alt="Official YUVAAN 2026–27 attendee pass template"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                      setAspectRatio(img.naturalWidth / img.naturalHeight);
                    }
                  }}
                  onError={() => setTemplateFailed(true)}
                  className="block h-full w-full object-fill"
                  draggable={false}
                />
              )}

              {/* Dynamic Photo Overlay clipped flush inside the octagonal frame */}
              <div
                style={{
                  left: `${slots.photo.x}%`,
                  top: `${slots.photo.y}%`,
                  width: `${slots.photo.width}%`,
                  height: `${slots.photo.height}%`,
                  borderRadius: photoBorderRadius,
                  clipPath: photoClipPath,
                  border:
                    slots.photo.borderColor && photoBorderPx > 0
                      ? `${photoBorderPx}px solid ${slots.photo.borderColor}`
                      : undefined,
                  backgroundColor: photoUrl
                    ? '#1c0528'
                    : (slots.photo.backgroundColor ?? 'transparent'),
                }}
                className="absolute overflow-hidden transition-colors"
              >
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Participant portrait preview"
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: `50% ${Math.round(slots.photo.objectPositionY * 100)}%`,
                    }}
                    draggable={false}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-end pb-5 text-[#5b4785]/80">
                    <UserRound
                      className="sr-only"
                      aria-hidden="true"
                    />
                    <span
                      style={{ fontSize: `${Math.max(8, stageWidth * 0.022)}px` }}
                      className="rounded-full bg-white/75 px-2.5 py-0.5 font-condensed font-semibold tracking-[0.12em] text-[#3a1665] uppercase shadow-xs"
                    >
                      Your Photo
                    </span>
                  </div>
                )}
              </div>

              {/* Official Headline Overlay ("I AM ATTENDING / YUVAAN 2026–27!!") */}
              {headline && (
                <div
                  aria-hidden="true"
                  style={{
                    left: `${headline.x}%`,
                    top: `${headline.y}%`,
                    width: `${headline.width}%`,
                    height: `${headline.height}%`,
                    fontFamily: headline.fontFamily,
                    fontSize: `${(headline.fontSizePercent / 100) * stageWidth}px`,
                    fontWeight: headline.fontWeight,
                    fontStyle: headline.italic ? 'italic' : 'normal',
                    lineHeight: headline.lineHeight,
                    letterSpacing: `${headline.letterSpacingEm}em`,
                    color: headline.color,
                  }}
                  className="pointer-events-none absolute flex flex-col items-center justify-center text-center uppercase"
                >
                  {headline.lines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </div>
              )}

              {/* Optional Ribbon Label */}
              {ribbonBadge && (
                <div
                  aria-hidden="true"
                  style={{
                    left: `${ribbonBadge.x}%`,
                    top: `${ribbonBadge.y}%`,
                    width: `${ribbonBadge.width}%`,
                    height: `${ribbonBadge.height}%`,
                    fontFamily: ribbonBadge.fontFamily,
                    fontSize: `${(ribbonBadge.fontSizePercent / 100) * stageWidth}px`,
                    fontWeight: ribbonBadge.fontWeight,
                    fontStyle: ribbonBadge.italic ? 'italic' : 'normal',
                    letterSpacing: `${ribbonBadge.letterSpacingEm}em`,
                    color: ribbonBadge.color,
                    textShadow: '0 2px 6px rgba(20, 0, 35, 0.55)',
                  }}
                  className="pointer-events-none absolute flex items-center justify-center leading-none"
                >
                  {ribbonBadge.text}
                </div>
              )}

              {/* Optional Divider (only when using placeholder structural template) */}
              {isPlaceholderTemplate && placeholderDivider && (
                <div
                  aria-hidden="true"
                  className="absolute -translate-x-1/2 rounded-full"
                  style={{
                    left: '50%',
                    top: `${placeholderDivider.y}%`,
                    width: `${placeholderDivider.width}%`,
                    height: `${Math.max(2, (placeholderDivider.height / 100) * (stageWidth / aspectRatio))}px`,
                    backgroundColor: placeholderDivider.color,
                  }}
                />
              )}

              {/* Dynamic Full Name Overlay (centered inside the dark purple ribbon) */}
              <div
                style={{
                  left: `${slots.name.x}%`,
                  top: `${slots.name.y}%`,
                  width: `${slots.name.width}%`,
                  height: `${slots.name.maxHeight}%`,
                  textAlign: slots.name.align,
                  fontFamily: slots.name.fontFamily,
                  fontSize: `${computeFontSize(
                    trimmedName,
                    slots.name.fontSizePercent,
                    slots.name.minFontSizePercent,
                    12
                  )}px`,
                  fontWeight: slots.name.fontWeight,
                  color: trimmedName ? slots.name.color : 'rgba(255,255,255,0.68)',
                  lineHeight: slots.name.lineHeight,
                  letterSpacing: slots.name.letterSpacingEm
                    ? `${slots.name.letterSpacingEm}em`
                    : undefined,
                  textTransform: slots.name.textTransform,
                  textShadow: slots.name.shadowColor
                    ? `0 2px 6px ${slots.name.shadowColor}`
                    : undefined,
                }}
                className={`pointer-events-none absolute flex items-center overflow-hidden ${
                  slots.name.align === 'center'
                    ? 'justify-center'
                    : slots.name.align === 'right'
                      ? 'justify-end'
                      : 'justify-start'
                }`}
              >
                <span className="truncate whitespace-nowrap">
                  {trimmedName || slots.name.placeholder}
                </span>
              </div>

              {/* Dynamic University Overlay (auto-matched font preset, centered in white space) */}
              <div
                style={{
                  left: `${slots.university.x}%`,
                  top: `${slots.university.y}%`,
                  width: `${slots.university.width}%`,
                  height: `${slots.university.maxHeight}%`,
                  textAlign: slots.university.align,
                  fontFamily: uniPreset.fontFamily,
                  fontSize: `${computeFontSize(
                    trimmedUniversity,
                    slots.university.fontSizePercent * uniPreset.sizeScale,
                    slots.university.minFontSizePercent * uniPreset.sizeScale,
                    24
                  )}px`,
                  fontWeight: uniPreset.fontWeight,
                  color: trimmedUniversity ? slots.university.color : '#b395a3',
                  lineHeight: slots.university.lineHeight,
                  letterSpacing: `${uniPreset.letterSpacingEm}em`,
                  textTransform: trimmedUniversity ? uniPreset.textTransform : 'none',
                }}
                className="pointer-events-none absolute flex items-center justify-center overflow-hidden transition-all"
              >
                <span
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: slots.university.maxLines,
                    WebkitBoxOrient: 'vertical',
                  }}
                  className="overflow-hidden break-words"
                >
                  {trimmedUniversity || slots.university.placeholder}
                </span>
              </div>

              {/* Subtle generating overlay */}
              {isGenerating && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[1px]">
                  <span className="rounded-full bg-[#1a0001] px-4 py-2 font-sans text-xs font-semibold text-yuvaan-gold ring-1 ring-yuvaan-gold/40 shadow-lg">
                    Rendering high-resolution PNG…
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Helper caption */}
        {!generatedPass && (
          <p className="mt-4 text-center font-sans text-xs font-normal text-yuvaan-muted">
            Your personalised YUVAAN pass will appear here.
          </p>
        )}
      </div>

      {/* Post-Generation Actions + Multi-Platform Social Transfer */}
      {generatedPass && (
        <>
          <div className="animate-fade-up mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f48c25] to-[#f7a928] px-5 py-3.5 font-sans text-sm font-semibold text-[#1a0001] shadow-[0_10px_24px_-10px_rgba(244,140,37,0.65)] transition-all hover:brightness-105 active:scale-[0.99]"
            >
              <Download className="h-4 w-4" />
              Download Pass
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#752e26] bg-[#310907] px-5 py-3.5 font-sans text-sm font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/50 hover:bg-[#410e0a]"
            >
              <RotateCcw className="h-4 w-4" />
              Create Another Pass
            </button>
          </div>

          <SharePassPanel
            pass={generatedPass}
            fullName={trimmedName}
            university={trimmedUniversity}
          />
        </>
      )}
    </section>
  );
}
