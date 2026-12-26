import {
  PASS_TEMPLATE_CONFIG,
  getProfileById,
  getTemplateConfigForProfile,
  type PassProfileId,
  type PassTemplateConfig,
  type PhotoSlotConfig,
  type TextSlotConfig,
} from '../config/passTemplate';
import {
  UNIVERSITY_FONT_PRESETS,
  resolveUniversityFontPreset,
  type UniversityFontPresetId,
} from '../data/universities';

export interface PhotoTransform {
  /** Zoom multiplier (1 = fill frame cleanly, up to 2.5) */
  zoom: number;
  /** Horizontal pan offset as fraction of frame width (clamped to avoid gaps) */
  offsetX: number;
  /** Vertical pan offset as fraction of frame height (clamped to avoid gaps) */
  offsetY: number;
}

export const DEFAULT_PHOTO_TRANSFORM: PhotoTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
};

export interface PassData {
  fullName: string;
  designation?: string;
  university: string;
  /** Required participant role / profile */
  profile?: PassProfileId | null;
  /** Optional explicit font preset override; defaults to auto-matched preset */
  universityFontPreset?: UniversityFontPresetId;
  photoUrl: string;
  photoTransform?: PhotoTransform;
}

/**
 * Compute exact cover-fit + pan/zoom placement inside the photo frame.
 * Shared verbatim by BOTH the live CSS preview and the HTML5 Canvas export
 * so downloaded PNG framing matches the preview pixel-for-pixel, with zero gaps.
 */
export function computePhotoPlacement(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
  objectPositionY: number,
  transform: PhotoTransform = DEFAULT_PHOTO_TRANSFORM
): { left: number; top: number; width: number; height: number } {
  const safeImgW = Math.max(1, imgW);
  const safeImgH = Math.max(1, imgH);
  const zoom = Math.max(1, Math.min(2.5, transform.zoom || 1));

  const baseScale = Math.max(boxW / safeImgW, boxH / safeImgH);
  const drawW = safeImgW * baseScale * zoom;
  const drawH = safeImgH * baseScale * zoom;

  const slackX = Math.max(0, drawW - boxW);
  const slackY = Math.max(0, drawH - boxH);

  const baseLeft = -slackX * 0.5;
  const baseTop = -slackY * Math.max(0, Math.min(1, objectPositionY));

  const clampedLeft = Math.max(
    -slackX,
    Math.min(0, baseLeft + transform.offsetX * boxW)
  );
  const clampedTop = Math.max(
    -slackY,
    Math.min(0, baseTop + transform.offsetY * boxH)
  );

  return { left: clampedLeft, top: clampedTop, width: drawW, height: drawH };
}

export interface RenderedPassResult {
  dataUrl: string;
  blob: Blob;
  width: number;
  height: number;
  filename: string;
}

/**
 * Validate an uploaded photograph before reading it into memory.
 * Returns an error message string if invalid, or null if valid.
 */
export function validatePhotoFile(
  file: File,
  config: PassTemplateConfig = PASS_TEMPLATE_CONFIG
): string | null {
  if (!config.validation.allowedTypes.includes(file.type)) {
    return 'Please upload a valid image file (JPG, PNG, or WebP).';
  }
  const maxBytes = config.validation.maxFileSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `Image is too large. Please choose a photo under ${config.validation.maxFileSizeMB} MB.`;
  }
  if (file.size === 0) {
    return 'The selected file appears to be empty. Please choose another photograph.';
  }
  return null;
}

/**
 * Create a clean, filesystem-safe filename slug from the participant's name.
 */
export function createPassFilename(
  fullName: string,
  prefix: string = PASS_TEMPLATE_CONFIG.outputFilePrefix
): string {
  const slug = fullName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${prefix}-${slug || 'attendee'}.png`;
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error(`Could not load image asset: ${src}`));
    img.src = src;
  });
}

export function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function tracePhotoClip(
  ctx: CanvasRenderingContext2D,
  slot: PhotoSlotConfig,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  if (slot.shape === 'circle') {
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.closePath();
    return;
  }
  if (slot.shape === 'octagon') {
    const c = ((slot.chamferPercent ?? 10.6) / 100) * w;
    ctx.beginPath();
    ctx.moveTo(x + c, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h);
    ctx.lineTo(x + c, y + h);
    ctx.lineTo(x, y + h - c);
    ctx.lineTo(x, y + c);
    ctx.closePath();
    return;
  }
  if (slot.shape === 'rounded') {
    const radius = (slot.borderRadiusPercent / 100) * w;
    traceRoundedRect(ctx, x, y, w, h, radius);
    return;
  }
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  objectPositionY: number,
  transform: PhotoTransform = DEFAULT_PHOTO_TRANSFORM
): void {
  const placement = computePhotoPlacement(
    img.naturalWidth,
    img.naturalHeight,
    dw,
    dh,
    objectPositionY,
    transform
  );
  ctx.drawImage(
    img,
    dx + placement.left,
    dy + placement.top,
    placement.width,
    placement.height
  );
}

function transformText(
  text: string,
  transform?: TextSlotConfig['textTransform']
): string {
  const trimmed = text.trim();
  if (transform === 'uppercase') return trimmed.toUpperCase();
  if (transform === 'capitalize') {
    return trimmed.replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return trimmed;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = '';
    }

    if (ctx.measureText(word).width > maxWidth) {
      let chunk = '';
      for (const char of word) {
        const nextChunk = chunk + char;
        if (chunk && ctx.measureText(nextChunk).width > maxWidth) {
          lines.push(chunk);
          chunk = char;
        } else {
          chunk = nextChunk;
        }
      }
      current = chunk;
    } else {
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function truncateLineWithEllipsis(
  ctx: CanvasRenderingContext2D,
  line: string,
  maxWidth: number
): string {
  const ellipsis = '…';
  if (ctx.measureText(line).width <= maxWidth) return line;
  let trimmed = line;
  while (trimmed.length > 0 && ctx.measureText(trimmed + ellipsis).width > maxWidth) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return trimmed + ellipsis;
}

function setLetterSpacing(ctx: CanvasRenderingContext2D, value: string): void {
  if ('letterSpacing' in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = value;
  }
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  slot: TextSlotConfig,
  canvasWidth: number,
  canvasHeight: number
): void {
  const text = transformText(rawText, slot.textTransform);
  if (!text) return;

  const boxX = (slot.x / 100) * canvasWidth;
  const boxY = (slot.y / 100) * canvasHeight;
  const boxW = (slot.width / 100) * canvasWidth;
  const boxH = (slot.maxHeight / 100) * canvasHeight;

  const maxFontSize = (slot.fontSizePercent / 100) * canvasWidth;
  const minFontSize = (slot.minFontSizePercent / 100) * canvasWidth;

  let chosenSize = maxFontSize;
  let chosenLines: string[] = [text];

  const step = Math.max(1, maxFontSize * 0.03);
  for (let size = maxFontSize; size >= minFontSize; size -= step) {
    ctx.font = `${slot.fontWeight} ${size}px ${slot.fontFamily}`;
    setLetterSpacing(ctx, slot.letterSpacingEm !== undefined ? `${slot.letterSpacingEm}em` : '0px');

    const lines = wrapTextLines(ctx, text, boxW);
    const totalHeight = lines.length * size * slot.lineHeight;
    const fitsLines = lines.length <= slot.maxLines;
    const fitsHeight = totalHeight <= boxH || lines.length === 1;

    chosenSize = size;
    chosenLines = lines;

    if (fitsLines && fitsHeight) break;
  }

  ctx.font = `${slot.fontWeight} ${chosenSize}px ${slot.fontFamily}`;
  setLetterSpacing(ctx, slot.letterSpacingEm !== undefined ? `${slot.letterSpacingEm}em` : '0px');

  if (chosenLines.length > slot.maxLines) {
    const truncated = chosenLines.slice(0, slot.maxLines);
    const overflow = chosenLines.slice(slot.maxLines).join(' ');
    const lastIdx = slot.maxLines - 1;
    truncated[lastIdx] = truncateLineWithEllipsis(
      ctx,
      `${truncated[lastIdx]} ${overflow}`,
      boxW
    );
    chosenLines = truncated;
  }

  ctx.fillStyle = slot.color;
  ctx.textBaseline = 'top';

  let anchorX = boxX;
  if (slot.align === 'center') {
    ctx.textAlign = 'center';
    anchorX = boxX + boxW / 2;
  } else if (slot.align === 'right') {
    ctx.textAlign = 'right';
    anchorX = boxX + boxW;
  } else {
    ctx.textAlign = 'left';
  }

  const lineStep = chosenSize * slot.lineHeight;
  const totalTextHeight = chosenLines.length * lineStep;
  const startY =
    slot.verticalAlign === 'middle'
      ? boxY + (boxH - totalTextHeight) / 2 + chosenSize * 0.05
      : boxY;

  if (slot.shadowColor) {
    ctx.save();
    ctx.shadowColor = slot.shadowColor;
    ctx.shadowBlur = Math.max(4, canvasWidth * 0.008);
    chosenLines.forEach((line, idx) => {
      ctx.fillText(line, anchorX, startY + idx * lineStep);
    });
    ctx.restore();
  } else {
    chosenLines.forEach((line, idx) => {
      ctx.fillText(line, anchorX, startY + idx * lineStep);
    });
  }

  setLetterSpacing(ctx, '0px');
}

/**
 * Explicitly request every font face required for the pass slots before
 * drawing onto the HTML5 Canvas to prevent silent system-font fallback.
 */
async function ensurePassFontsLoaded(config: PassTemplateConfig): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;

  const { name } = config.slots;
  const requests = [
    `${name.fontWeight} 48px ${name.fontFamily}`,
    '400 32px "Libre Baskerville"',
    'italic 400 28px "Libre Baskerville"',
    '700 32px "Libre Baskerville"',
    '600 32px "Oswald"',
    '700 32px "Oswald"',
    'italic 700 48px "Oswald"',
    '600 32px "Montserrat"',
    'italic 800 44px "Montserrat"',
    '700 16px "Montserrat"',
    '800 16px "Montserrat"',
    '400 16px "Poppins"',
    '600 16px "Poppins"',
  ];

  await Promise.allSettled(
    requests.map((fontSpec) => document.fonts.load(fontSpec))
  );
  await document.fonts.ready;
}

/**
 * Composite the official YUVAAN pass template, attendee photo, ribbon badge,
 * full name, and university name directly onto an offscreen HTML5 Canvas at
 * crisp high resolution (1080 × 1350 PNG).
 */
export async function renderPassToPng(
  data: PassData,
  configOverride?: PassTemplateConfig
): Promise<RenderedPassResult> {
  const config = configOverride ?? getTemplateConfigForProfile(data.profile ?? null);
  await ensurePassFontsLoaded(config);

  const [templateImg, photoImg, logoImg, watermarkImg] = await Promise.all([
    loadImage(config.templateUrl).catch(() => {
      throw new Error(
        'Could not load the pass template image. Please ensure the template file is available.'
      );
    }),
    loadImage(data.photoUrl).catch(() => {
      throw new Error(
        'Could not read your uploaded photograph. Please try choosing another image.'
      );
    }),
    config.logoOverlay
      ? loadImage(config.logoOverlay.src).catch(() => null)
      : Promise.resolve(null),
    config.watermark
      ? loadImage(config.watermark.src).catch(() => null)
      : Promise.resolve(null),
  ]);

  const width = Math.min(
    2400,
    Math.max(config.exportWidth, templateImg.naturalWidth || config.fallbackWidth)
  );
  const height = Math.min(
    3000,
    Math.max(config.exportHeight, templateImg.naturalHeight || config.fallbackHeight)
  );

  // Guard against corrupted or decompression-bomb images exhausting browser memory
  const MAX_IMAGE_PIXELS = 64_000_000;
  if (
    photoImg.naturalWidth <= 0 ||
    photoImg.naturalHeight <= 0 ||
    photoImg.naturalWidth * photoImg.naturalHeight > MAX_IMAGE_PIXELS
  ) {
    throw new Error(
      'This image resolution is unsupported or too large to process safely. Please choose another photograph.'
    );
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Your browser could not initialize the image generator. Please try again.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Draw the official designer template preserving original colors
  ctx.drawImage(templateImg, 0, 0, width, height);

  // 2. Draw uploaded photograph clipped flush inside the octagonal frame
  const pSlot = config.slots.photo;
  const px = (pSlot.x / 100) * width;
  const py = (pSlot.y / 100) * height;
  const pw = (pSlot.width / 100) * width;
  const ph = (pSlot.height / 100) * height;

  ctx.save();
  tracePhotoClip(ctx, pSlot, px, py, pw, ph);
  ctx.clip();
  drawCoverImage(
    ctx,
    photoImg,
    px,
    py,
    pw,
    ph,
    pSlot.objectPositionY,
    data.photoTransform ?? DEFAULT_PHOTO_TRANSFORM
  );
  ctx.restore();

  if (pSlot.borderColor && pSlot.borderWidthPercent) {
    const borderPx = (pSlot.borderWidthPercent / 100) * width;
    ctx.save();
    tracePhotoClip(ctx, pSlot, px, py, pw, ph);
    ctx.strokeStyle = pSlot.borderColor;
    ctx.lineWidth = borderPx;
    ctx.stroke();
    ctx.restore();
  }

  // 3. Draw official AIU circular seal (solid dark badge when ringColor set, or transparent stamp)
  if (config.logoOverlay && logoImg) {
    const lo = config.logoOverlay;
    const lx = (lo.x / 100) * width;
    const ly = (lo.y / 100) * height;
    const ld = (lo.widthPercent / 100) * width;
    const cx = lx + ld / 2;
    const cy = ly + ld / 2;

    if (lo.ringColor) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = Math.max(8, width * 0.014);
      ctx.beginPath();
      ctx.arc(cx, cy, ld / 2, 0, Math.PI * 2);
      ctx.fillStyle = '#180107';
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, ld / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, lx, ly, ld, ld);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, ld / 2, 0, Math.PI * 2);
      ctx.strokeStyle = lo.ringColor;
      ctx.lineWidth = Math.max(2, width * 0.003);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.drawImage(logoImg, lx, ly, ld, ld);
    }
  }

  // 3b. Draw subtle low-opacity DSA media crew watermark under CGC University logo
  if (config.watermark && watermarkImg && watermarkImg.naturalWidth > 0) {
    const wm = config.watermark;
    const wx = (wm.x / 100) * width;
    const wy = (wm.y / 100) * height;
    const ww = (wm.widthPercent / 100) * width;
    const wh = ww * (watermarkImg.naturalHeight / watermarkImg.naturalWidth);

    ctx.save();
    ctx.globalAlpha = wm.opacity;
    ctx.drawImage(watermarkImg, wx, wy, ww, wh);
    ctx.restore();
  }

  // 4. Draw official headline ("I AM ATTENDING / YUVAAN 2026–27!!")
  if (config.headline) {
    const hl = config.headline;
    const fontSize = (hl.fontSizePercent / 100) * width;
    const cx = ((hl.x + hl.width / 2) / 100) * width;
    const startY = (hl.y / 100) * height;
    const boxH = (hl.height / 100) * height;
    const lineStep = fontSize * hl.lineHeight;
    const totalH = hl.lines.length * lineStep;
    const firstY = startY + (boxH - totalH) / 2 + fontSize * 0.05;

    ctx.save();
    ctx.font = `${hl.italic ? 'italic ' : ''}${hl.fontWeight} ${fontSize}px ${hl.fontFamily}`;
    setLetterSpacing(ctx, `${hl.letterSpacingEm}em`);
    ctx.fillStyle = hl.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    hl.lines.forEach((line, idx) => {
      ctx.fillText(line, cx, firstY + idx * lineStep);
    });
    ctx.restore();
    setLetterSpacing(ctx, '0px');
  }

  // 5. Draw participant's Full Name, optional Designation, "— from —", and University
  const trimmedDesignation = data.designation?.trim() ?? '';
  const compactLayout =
    trimmedDesignation && config.withDesignation ? config.withDesignation : null;

  const nameSlot: TextSlotConfig = compactLayout
    ? {
        ...config.slots.name,
        y: compactLayout.nameY ?? config.slots.name.y,
        maxHeight: compactLayout.nameMaxHeight ?? config.slots.name.maxHeight,
      }
    : config.slots.name;

  const uniPreset = data.universityFontPreset
    ? UNIVERSITY_FONT_PRESETS[data.universityFontPreset]
    : resolveUniversityFontPreset(data.university);

  const uniBaseFont = compactLayout
    ? compactLayout.universityFontSizePercent
    : config.slots.university.fontSizePercent;

  const universitySlot: TextSlotConfig = {
    ...config.slots.university,
    y: compactLayout ? compactLayout.universityY : config.slots.university.y,
    maxHeight: compactLayout
      ? compactLayout.universityMaxHeight
      : config.slots.university.maxHeight,
    fontFamily: uniPreset.fontFamily,
    fontWeight: uniPreset.fontWeight,
    fontSizePercent: uniBaseFont * uniPreset.sizeScale,
    minFontSizePercent:
      config.slots.university.minFontSizePercent * uniPreset.sizeScale,
    letterSpacingEm: uniPreset.letterSpacingEm,
    textTransform: uniPreset.textTransform,
  };

  drawFittedText(ctx, data.fullName, nameSlot, width, height);

  if (compactLayout) {
    drawFittedText(ctx, trimmedDesignation, compactLayout.designation, width, height);
  }

  // Elegant italic serif "— from —" separator between participant name/designation and university
  if (config.fromConnector) {
    const fc = config.fromConnector;
    const fcY = compactLayout ? compactLayout.fromY : fc.y;
    const fcH = compactLayout ? compactLayout.fromHeight : fc.height;
    const fcFontPct = compactLayout
      ? compactLayout.fromFontSizePercent
      : fc.fontSizePercent;

    const fontSize = (fcFontPct / 100) * width;
    const cx = (fc.centerX / 100) * width;
    const cy = ((fcY + fcH / 2) / 100) * height;
    const lineW = (fc.lineWidthPercent / 100) * width;
    const lineGap = fontSize * 0.6;

    ctx.save();
    ctx.font = `italic 400 ${fontSize}px ${fc.fontFamily}`;
    ctx.fillStyle = fc.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fc.text, cx, cy);

    const textW = ctx.measureText(fc.text).width;
    ctx.strokeStyle = fc.lineColor;
    ctx.lineWidth = Math.max(1.2, width * 0.0018);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - textW / 2 - lineGap - lineW, cy);
    ctx.lineTo(cx - textW / 2 - lineGap, cy);
    ctx.moveTo(cx + textW / 2 + lineGap, cy);
    ctx.lineTo(cx + textW / 2 + lineGap + lineW, cy);
    ctx.stroke();
    ctx.restore();
  }

  drawFittedText(ctx, data.university, universitySlot, width, height);

  // 6. Draw selected profile badge pill on standard passes (Team Manager has its own artwork ribbon)
  const selectedProfile = getProfileById(data.profile ?? null);
  if (config.rolePill && selectedProfile) {
    const rp = config.rolePill;
    const label = selectedProfile.label.toUpperCase();
    const fontSize = (rp.fontSizePercent / 100) * width;
    const pillH = (rp.height / 100) * height;
    const maxPillW = (rp.maxWidth / 100) * width;
    const cx = (rp.centerX / 100) * width;
    const pillY = (rp.y / 100) * height;

    ctx.save();
    ctx.font = `${rp.fontWeight} ${fontSize}px ${rp.fontFamily}`;
    setLetterSpacing(ctx, `${rp.letterSpacingEm}em`);
    const textW = ctx.measureText(label).width;
    const padX = fontSize * 1.1;
    const pillW = Math.min(maxPillW, Math.max(textW + padX * 2, pillH * 2.2));
    const pillX = cx - pillW / 2;

    traceRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fillStyle = rp.bgColor;
    ctx.fill();
    ctx.strokeStyle = rp.borderColor;
    ctx.lineWidth = Math.max(1.5, width * 0.0022);
    ctx.stroke();

    ctx.fillStyle = rp.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, pillY + pillH / 2 + fontSize * 0.04);
    ctx.restore();
    setLetterSpacing(ctx, '0px');
  }

  // 6. Export lossless high-resolution PNG blob & data URL
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error('Failed to export PNG image. Please try again.'));
      },
      'image/png',
      1.0
    );
  });

  const dataUrl = canvas.toDataURL('image/png', 1.0);
  const filename = createPassFilename(data.fullName, config.outputFilePrefix);

  return { dataUrl, blob, width, height, filename };
}

/**
 * Trigger a clean browser download for the generated high-resolution PNG blob.
 */
export function downloadPassBlob(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}
