import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  CheckCircle2,
  Download,
  Move,
  RotateCcw,
  UserRound,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PASS_TEMPLATE_CONFIG } from '../config/passTemplate';
import {
  UNIVERSITY_FONT_PRESETS,
  resolveUniversityFontPreset,
} from '../data/universities';
import {
  DEFAULT_PHOTO_TRANSFORM,
  computePhotoPlacement,
  type PhotoTransform,
  type RenderedPassResult,
} from '../utils/passRenderer';
import { SharePassPanel } from './SharePassPanel';
import type { UniversityFontMode } from './UniversitySelect';

interface PassPreviewProps {
  fullName: string;
  university: string;
  universityFontMode: UniversityFontMode;
  photoUrl: string | null;
  photoTransform: PhotoTransform;
  generatedPass: RenderedPassResult | null;
  isGenerating: boolean;
  onPhotoTransformChange: (next: PhotoTransform) => void;
  onDownload: () => void;
  onReset: () => void;
}

export function PassPreview({
  fullName,
  university,
  universityFontMode,
  photoUrl,
  photoTransform,
  generatedPass,
  isGenerating,
  onPhotoTransformChange,
  onDownload,
  onReset,
}: PassPreviewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);

  const [stageWidth, setStageWidth] = useState(440);
  const [aspectRatio, setAspectRatio] = useState(
    PASS_TEMPLATE_CONFIG.fallbackWidth / PASS_TEMPLATE_CONFIG.fallbackHeight
  );
  const [templateFailed, setTemplateFailed] = useState(false);
  const [photoNaturalSize, setPhotoNaturalSize] = useState<{
    w: number;
    h: number;
  } | null>(null);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  // Reset cached natural dimensions whenever a new photo is loaded
  useEffect(() => {
    setPhotoNaturalSize(null);
  }, [photoUrl]);

  // Track rendered preview width so percentage-based sizing matches Canvas export exactly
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

  // Compute exact photo slot pixel dimensions on the live stage
  const stageHeight = stageWidth / aspectRatio;
  const slotWidthPx = (slots.photo.width / 100) * stageWidth;
  const slotHeightPx = (slots.photo.height / 100) * stageHeight;

  const photoPlacement =
    photoNaturalSize && slotWidthPx > 0 && slotHeightPx > 0
      ? computePhotoPlacement(
          photoNaturalSize.w,
          photoNaturalSize.h,
          slotWidthPx,
          slotHeightPx,
          slots.photo.objectPositionY,
          photoTransform
        )
      : null;

  const clampOffsetsForImage = (
    nextZoom: number,
    rawOffsetX: number,
    rawOffsetY: number
  ): PhotoTransform => {
    if (!photoNaturalSize || slotWidthPx <= 0 || slotHeightPx <= 0) {
      return { zoom: nextZoom, offsetX: rawOffsetX, offsetY: rawOffsetY };
    }
    const baseScale = Math.max(
      slotWidthPx / photoNaturalSize.w,
      slotHeightPx / photoNaturalSize.h
    );
    const drawW = photoNaturalSize.w * baseScale * nextZoom;
    const drawH = photoNaturalSize.h * baseScale * nextZoom;
    const slackX = Math.max(0, drawW - slotWidthPx);
    const slackY = Math.max(0, drawH - slotHeightPx);

    const baseLeft = -slackX * 0.5;
    const baseTop = -slackY * slots.photo.objectPositionY;

    const minOffsetX = (-slackX - baseLeft) / slotWidthPx;
    const maxOffsetX = -baseLeft / slotWidthPx;
    const minOffsetY = (-slackY - baseTop) / slotHeightPx;
    const maxOffsetY = -baseTop / slotHeightPx;

    return {
      zoom: nextZoom,
      offsetX: Math.max(minOffsetX, Math.min(maxOffsetX, rawOffsetX)),
      offsetY: Math.max(minOffsetY, Math.min(maxOffsetY, rawOffsetY)),
    };
  };

  const handlePhotoPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!photoUrl || generatedPass) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDraggingPhoto(true);
    dragStartRef.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      startOffsetX: photoTransform.offsetX,
      startOffsetY: photoTransform.offsetY,
    };
  };

  const handlePhotoPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || slotWidthPx <= 0 || slotHeightPx <= 0) return;
    const dx = event.clientX - dragStartRef.current.clientX;
    const dy = event.clientY - dragStartRef.current.clientY;
    const next = clampOffsetsForImage(
      photoTransform.zoom,
      dragStartRef.current.startOffsetX + dx / slotWidthPx,
      dragStartRef.current.startOffsetY + dy / slotHeightPx
    );
    onPhotoTransformChange(next);
  };

  const handlePhotoPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragStartRef.current = null;
    setIsDraggingPhoto(false);
  };

  const handleZoomChange = (nextZoom: number) => {
    const clampedZoom = Math.max(1, Math.min(2.5, Number(nextZoom.toFixed(2))));
    onPhotoTransformChange(
      clampOffsetsForImage(
        clampedZoom,
        photoTransform.offsetX,
        photoTransform.offsetY
      )
    );
  };

  const isAdjusted =
    Math.abs(photoTransform.zoom - 1) > 0.01 ||
    Math.abs(photoTransform.offsetX) > 0.005 ||
    Math.abs(photoTransform.offsetY) > 0.005;

  // Compute CSS clip-path matching Canvas polygon bevel pixel-for-pixel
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

              {/* Interactive Draggable Photo Overlay clipped flush inside the octagonal frame */}
              <div
                onPointerDown={handlePhotoPointerDown}
                onPointerMove={handlePhotoPointerMove}
                onPointerUp={handlePhotoPointerEnd}
                onPointerCancel={handlePhotoPointerEnd}
                title={photoUrl ? 'Drag to reposition your photo' : undefined}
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
                className={`absolute overflow-hidden transition-colors ${
                  photoUrl
                    ? isDraggingPhoto
                      ? 'cursor-grabbing touch-none'
                      : 'cursor-grab touch-none'
                    : ''
                }`}
              >
                {photoUrl ? (
                  <>
                    <img
                      src={photoUrl}
                      alt="Participant portrait preview"
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                          setPhotoNaturalSize({
                            w: img.naturalWidth,
                            h: img.naturalHeight,
                          });
                        }
                      }}
                      className={
                        photoPlacement
                          ? 'pointer-events-none absolute max-w-none'
                          : 'pointer-events-none h-full w-full object-cover'
                      }
                      style={
                        photoPlacement
                          ? {
                              left: `${photoPlacement.left}px`,
                              top: `${photoPlacement.top}px`,
                              width: `${photoPlacement.width}px`,
                              height: `${photoPlacement.height}px`,
                            }
                          : {
                              objectPosition: `50% ${Math.round(slots.photo.objectPositionY * 100)}%`,
                            }
                      }
                      draggable={false}
                    />
                    {/* Subtle corner move indicator shown while hovering/dragging */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-white/95 uppercase backdrop-blur-xs transition-opacity ${
                        isDraggingPhoto ? 'opacity-100' : 'opacity-70'
                      }`}
                    >
                      <Move className="h-2.5 w-2.5" />
                      Drag
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-end pb-5 text-[#5b4785]/80">
                    <UserRound className="sr-only" aria-hidden="true" />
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

        {/* Interactive Photo Adjustment Controls (visible when a photo is uploaded & in live preview) */}
        {!generatedPass && photoUrl ? (
          <div className="mt-4 w-full max-w-[460px] rounded-xl border border-[#7c294b]/50 bg-[#1e040e]/85 px-3.5 py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold text-yuvaan-ivory">
                <Move className="h-3.5 w-3.5 text-yuvaan-gold" />
                Adjust Photo
                <span className="font-normal text-[#bfa0aa]">
                  · Drag image or zoom
                </span>
              </span>

              <div className="flex items-center gap-2">
                <span className="rounded bg-[#130208] px-1.5 py-0.5 font-condensed text-[11px] font-semibold text-yuvaan-gold ring-1 ring-[#6d2442]/60">
                  {photoTransform.zoom.toFixed(2)}×
                </span>
                {isAdjusted && (
                  <button
                    type="button"
                    onClick={() => onPhotoTransformChange(DEFAULT_PHOTO_TRANSFORM)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 font-sans text-[10px] font-semibold text-[#e6c7d2] transition-colors hover:bg-[#3a0a1e] hover:text-white"
                  >
                    <RotateCcw className="h-2.5 w-2.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => handleZoomChange(photoTransform.zoom - 0.1)}
                disabled={photoTransform.zoom <= 1}
                className="cursor-pointer rounded-lg border border-[#7c294b]/55 bg-[#2a0615] p-1.5 text-[#ebd1da] transition-colors hover:border-yuvaan-gold/50 hover:text-white disabled:opacity-40"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>

              <input
                type="range"
                min={1}
                max={2.5}
                step={0.05}
                value={photoTransform.zoom}
                aria-label="Photo zoom level"
                onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#4a1127] accent-[#f48c25]"
              />

              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => handleZoomChange(photoTransform.zoom + 0.1)}
                disabled={photoTransform.zoom >= 2.5}
                className="cursor-pointer rounded-lg border border-[#7c294b]/55 bg-[#2a0615] p-1.5 text-[#ebd1da] transition-colors hover:border-yuvaan-gold/50 hover:text-white disabled:opacity-40"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          !generatedPass && (
            <p className="mt-4 text-center font-sans text-xs font-normal text-yuvaan-muted">
              Your personalised YUVAAN pass will appear here.
            </p>
          )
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
