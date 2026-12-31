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
import {
  getProfileById,
  getTemplateConfigForProfile,
  type PassProfileId,
} from '../config/passTemplate';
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
  profile: PassProfileId | null;
  fullName: string;
  designation: string;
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
  profile,
  fullName,
  designation,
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
  const templateConfig = getTemplateConfigForProfile(profile);
  const selectedProfile = getProfileById(profile);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);

  const [stageWidth, setStageWidth] = useState(440);
  const [aspectRatio, setAspectRatio] = useState(
    templateConfig.fallbackWidth / templateConfig.fallbackHeight
  );
  const [templateFailed, setTemplateFailed] = useState(false);
  const [photoNaturalSize, setPhotoNaturalSize] = useState<{
    w: number;
    h: number;
  } | null>(null);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  // Sync aspect ratio & clear template error when switching between standard & Team Manager
  useEffect(() => {
    setAspectRatio(templateConfig.fallbackWidth / templateConfig.fallbackHeight);
    setTemplateFailed(false);
  }, [templateConfig.templateUrl, templateConfig.fallbackWidth, templateConfig.fallbackHeight]);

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
  }, [generatedPass, templateConfig.templateUrl]);

  const {
    slots,
    headline,
    logoOverlay,
    watermark,
    fromConnector,
    rolePill,
    withDesignation,
    templateUrl,
  } = templateConfig;

  const trimmedName = fullName.trim();
  const trimmedDesignation = designation.trim();
  const trimmedUniversity = university.trim();

  const compactLayout =
    trimmedDesignation && withDesignation ? withDesignation : null;

  const activeNameY = compactLayout?.nameY ?? slots.name.y;
  const activeNameMaxH = compactLayout?.nameMaxHeight ?? slots.name.maxHeight;
  const activeFromY = compactLayout?.fromY ?? fromConnector?.y ?? 0;
  const activeFromH = compactLayout?.fromHeight ?? fromConnector?.height ?? 0;
  const activeFromFontPct =
    compactLayout?.fromFontSizePercent ?? fromConnector?.fontSizePercent ?? 0;
  const activeUniY = compactLayout?.universityY ?? slots.university.y;
  const activeUniMaxH =
    compactLayout?.universityMaxHeight ?? slots.university.maxHeight;
  const activeUniFontPct =
    compactLayout?.universityFontSizePercent ?? slots.university.fontSizePercent;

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

  const isRibbonName = templateConfig.templateKey === 'standard';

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
            ) : selectedProfile ? (
              selectedProfile.label
            ) : (
              'Live Preview'
            )}
          </span>
          <h2
            id="preview-heading"
            className="mt-2 font-display text-xl font-semibold tracking-tight text-yuvaan-ivory sm:text-2xl"
          >
            {generatedPass ? 'Your Personalised Poster Is Downloaded!' : 'Poster Preview'}
          </h2>
          {generatedPass && (
            <p className="mt-1 font-sans text-xs text-emerald-300/90">
              Saved automatically to your device — download again or share below.
            </p>
          )}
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
              alt={`Generated YUVAAN 2026–27 personalised poster for ${trimmedName || 'participant'}`}
              className="animate-fade-up block h-full w-full object-contain"
            />
          ) : (
            <div ref={stageRef} className="relative h-full w-full select-none">
              {/* Official Template Artwork (auto-switches for Team Manager) */}
              {templateFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#faf7f4] p-6 text-center text-sm text-[#6d5c57]">
                  <p className="font-semibold text-[#5e0902]">
                    Poster template could not be loaded.
                  </p>
                  <p className="mt-1 text-xs">
                    Ensure <code>{templateUrl}</code> exists in your <code>public</code> folder.
                  </p>
                </div>
              ) : (
                <img
                  key={templateUrl}
                  src={templateUrl}
                  alt={`Official YUVAAN 2026–27 ${selectedProfile?.label ?? ''} poster template`}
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

              {/* Official AIU Seal (dark circular medallion on Standard, pure transparent stamp on Team Manager) */}
              {logoOverlay && (
                <div
                  style={{
                    left: `${logoOverlay.x}%`,
                    top: `${logoOverlay.y}%`,
                    width: `${logoOverlay.widthPercent}%`,
                    aspectRatio: '1 / 1',
                    boxShadow: logoOverlay.ringColor
                      ? '0 4px 14px rgba(0,0,0,0.5)'
                      : undefined,
                    backgroundColor: logoOverlay.ringColor
                      ? '#180107'
                      : 'transparent',
                  }}
                  className="pointer-events-none absolute overflow-hidden rounded-full"
                >
                  <img
                    src={logoOverlay.src}
                    alt={logoOverlay.alt}
                    className="block h-full w-full object-contain"
                    draggable={false}
                  />
                  {logoOverlay.ringColor && (
                    <span
                      aria-hidden="true"
                      style={{
                        boxShadow: `inset 0 0 0 ${Math.max(1.5, stageWidth * 0.003)}px ${logoOverlay.ringColor}`,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full"
                    />
                  )}
                </div>
              )}

              {/* Subtle low-opacity DSA media crew watermark under CGC University logo */}
              {watermark && (
                <img
                  src={watermark.src}
                  alt={watermark.alt}
                  aria-hidden="true"
                  style={{
                    left: `${watermark.x}%`,
                    top: `${watermark.y}%`,
                    width: `${watermark.widthPercent}%`,
                    opacity: watermark.opacity,
                  }}
                  className="pointer-events-none absolute h-auto object-contain"
                  draggable={false}
                />
              )}

              {/* Official Headline Overlay (Standard Pass only) */}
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

              {/* Dynamic Full Name Overlay */}
              <div
                style={{
                  left: `${slots.name.x}%`,
                  top: `${activeNameY}%`,
                  width: `${slots.name.width}%`,
                  height: `${activeNameMaxH}%`,
                  textAlign: slots.name.align,
                  fontFamily: slots.name.fontFamily,
                  fontSize: `${computeFontSize(
                    trimmedName,
                    slots.name.fontSizePercent,
                    slots.name.minFontSizePercent,
                    isRibbonName ? 12 : 16
                  )}px`,
                  fontWeight: slots.name.fontWeight,
                  color: trimmedName
                    ? slots.name.color
                    : isRibbonName
                      ? 'rgba(255,255,255,0.68)'
                      : '#9e7c86',
                  lineHeight: slots.name.lineHeight,
                  letterSpacing: slots.name.letterSpacingEm
                    ? `${slots.name.letterSpacingEm}em`
                    : undefined,
                  textTransform: slots.name.textTransform,
                  textShadow: slots.name.shadowColor
                    ? `0 2px 6px ${slots.name.shadowColor}`
                    : undefined,
                }}
                className="pointer-events-none absolute flex items-center justify-center overflow-hidden"
              >
                {isRibbonName ? (
                  <span className="truncate whitespace-nowrap">
                    {trimmedName || slots.name.placeholder}
                  </span>
                ) : (
                  <span
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: slots.name.maxLines,
                      WebkitBoxOrient: 'vertical',
                    }}
                    className="overflow-hidden break-words"
                  >
                    {trimmedName || slots.name.placeholder}
                  </span>
                )}
              </div>

              {/* Optional Designation Overlay (only when user fills it in — clean dynamic spacing) */}
              {compactLayout && (
                <div
                  style={{
                    left: `${compactLayout.designation.x}%`,
                    top: `${compactLayout.designation.y}%`,
                    width: `${compactLayout.designation.width}%`,
                    height: `${compactLayout.designation.maxHeight}%`,
                    textAlign: compactLayout.designation.align,
                    fontFamily: compactLayout.designation.fontFamily,
                    fontSize: `${computeFontSize(
                      trimmedDesignation,
                      compactLayout.designation.fontSizePercent,
                      compactLayout.designation.minFontSizePercent,
                      26
                    )}px`,
                    fontWeight: compactLayout.designation.fontWeight,
                    color: compactLayout.designation.color,
                    lineHeight: compactLayout.designation.lineHeight,
                    letterSpacing: compactLayout.designation.letterSpacingEm
                      ? `${compactLayout.designation.letterSpacingEm}em`
                      : undefined,
                  }}
                  className="pointer-events-none absolute flex items-center justify-center overflow-hidden"
                >
                  <span className="truncate whitespace-nowrap">
                    {trimmedDesignation}
                  </span>
                </div>
              )}

              {/* Elegant italic serif "— from —" connector between Name/Designation & University */}
              {fromConnector && (
                <div
                  aria-hidden="true"
                  style={{
                    left: `${fromConnector.centerX}%`,
                    top: `${activeFromY}%`,
                    height: `${activeFromH}%`,
                    gap: `${Math.max(4, stageWidth * 0.014)}px`,
                  }}
                  className="pointer-events-none absolute flex -translate-x-1/2 items-center justify-center"
                >
                  <span
                    style={{
                      width: `${(fromConnector.lineWidthPercent / 100) * stageWidth}px`,
                      height: `${Math.max(1, stageWidth * 0.0018)}px`,
                      backgroundColor: fromConnector.lineColor,
                    }}
                    className="block rounded-full"
                  />
                  <span
                    style={{
                      fontFamily: fromConnector.fontFamily,
                      fontSize: `${(activeFromFontPct / 100) * stageWidth}px`,
                      fontStyle: 'italic',
                      fontWeight: 400,
                      color: fromConnector.color,
                    }}
                    className="leading-none whitespace-nowrap"
                  >
                    {fromConnector.text}
                  </span>
                  <span
                    style={{
                      width: `${(fromConnector.lineWidthPercent / 100) * stageWidth}px`,
                      height: `${Math.max(1, stageWidth * 0.0018)}px`,
                      backgroundColor: fromConnector.lineColor,
                    }}
                    className="block rounded-full"
                  />
                </div>
              )}

              {/* Dynamic University Overlay (auto-matched font preset) */}
              <div
                style={{
                  left: `${slots.university.x}%`,
                  top: `${activeUniY}%`,
                  width: `${slots.university.width}%`,
                  height: `${activeUniMaxH}%`,
                  textAlign: slots.university.align,
                  fontFamily: uniPreset.fontFamily,
                  fontSize: `${computeFontSize(
                    trimmedUniversity,
                    activeUniFontPct * uniPreset.sizeScale,
                    slots.university.minFontSizePercent * uniPreset.sizeScale,
                    24
                  )}px`,
                  fontWeight: uniPreset.fontWeight,
                  color: trimmedUniversity ? slots.university.color : '#a48f9c',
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

              {/* Selected Profile Badge Pill (Standard Pass only; Team Manager has built-in ribbon) */}
              {rolePill && selectedProfile && (
                <div
                  style={{
                    left: `${rolePill.centerX}%`,
                    top: `${rolePill.y}%`,
                    maxWidth: `${rolePill.maxWidth}%`,
                    height: `${rolePill.height}%`,
                    backgroundColor: rolePill.bgColor,
                    color: rolePill.textColor,
                    border: `${Math.max(1, stageWidth * 0.0022)}px solid ${rolePill.borderColor}`,
                    fontFamily: rolePill.fontFamily,
                    fontSize: `${(rolePill.fontSizePercent / 100) * stageWidth}px`,
                    fontWeight: rolePill.fontWeight,
                    letterSpacing: `${rolePill.letterSpacingEm}em`,
                    paddingLeft: `${stageWidth * 0.028}px`,
                    paddingRight: `${stageWidth * 0.028}px`,
                  }}
                  className="pointer-events-none absolute flex -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-full uppercase shadow-xs"
                >
                  {selectedProfile.label}
                </div>
              )}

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

        {/* Interactive Photo Adjustment Controls */}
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
              Your personalised YUVAAN poster will appear here.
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
              Download Again
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#752e26] bg-[#310907] px-5 py-3.5 font-sans text-sm font-semibold text-yuvaan-ivory transition-colors hover:border-yuvaan-gold/50 hover:bg-[#410e0a]"
            >
              <RotateCcw className="h-4 w-4" />
              Create Another Poster
            </button>
          </div>

          <SharePassPanel
            pass={generatedPass}
            fullName={trimmedName}
            university={trimmedUniversity}
            profileLabel={selectedProfile?.label}
            designation={trimmedDesignation || null}
          />
        </>
      )}
    </section>
  );
}
