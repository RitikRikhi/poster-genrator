import {
  createPassFilename,
  downloadPassBlob,
  loadImage,
  traceRoundedRect,
  type RenderedPassResult,
} from './passRenderer';

export type SocialFormatId =
  | 'ig-post'
  | 'ig-story'
  | 'linkedin'
  | 'whatsapp-status';

export interface SocialFormatSpec {
  id: SocialFormatId;
  label: string;
  sublabel: string;
  width: number;
  height: number;
  suffix: string;
}

export const SOCIAL_FORMATS: Record<SocialFormatId, SocialFormatSpec> = {
  'ig-post': {
    id: 'ig-post',
    label: 'IG Post',
    sublabel: '4:5 · 1080×1350',
    width: 1080,
    height: 1350,
    suffix: 'ig-post',
  },
  'ig-story': {
    id: 'ig-story',
    label: 'IG Story',
    sublabel: '9:16 · 1080×1920',
    width: 1080,
    height: 1920,
    suffix: 'ig-story',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    sublabel: '1:1 · 1200×1200',
    width: 1200,
    height: 1200,
    suffix: 'linkedin',
  },
  'whatsapp-status': {
    id: 'whatsapp-status',
    label: 'WhatsApp Status',
    sublabel: '9:16 · 1080×1920',
    width: 1080,
    height: 1920,
    suffix: 'wa-status',
  },
};

export function buildShareCaption(
  fullName: string,
  university: string,
  profileLabel?: string | null,
  designation?: string | null
): string {
  const name = fullName.trim() || 'Participant';
  const desig = designation?.trim();
  const desigPart = desig ? ` (${desig})` : '';
  const uni = university.trim();
  const uniLine = uni ? ` from ${uni}` : '';
  const roleLine = profileLabel ? ` as ${profileLabel}` : '';
  return [
    `I am attending YUVAAN 2026–27! 🎉`,
    ``,
    `Thrilled to be joining${roleLine} — ${name}${desigPart}${uniLine} at AIU's 40th Inter-University North Zone Youth Festival, hosted by CGC University, Mohali.`,
    `📅 4th – 8th January 2027`,
    ``,
    `#YUVAAN2026 #UNIFEST #CGCUniversityMohali #AIUNorthZone #YouthFestival`,
  ].join('\n');
}

/**
 * Render the generated YUVAAN pass inside a perfectly proportioned, festival-themed
 * social media canvas (IG Story / WhatsApp Status 9:16, LinkedIn 1:1, or raw IG Post 4:5).
 */
export async function renderSocialVariant(
  pass: RenderedPassResult,
  formatId: SocialFormatId,
  fullName: string
): Promise<{ blob: Blob; filename: string; width: number; height: number }> {
  const spec = SOCIAL_FORMATS[formatId];
  const baseName = createPassFilename(fullName).replace(/\.png$/, '');
  const filename = `${baseName}-${spec.suffix}.png`;

  // IG Post already matches the exact crisp 1080×1350 4:5 pass!
  if (formatId === 'ig-post' && pass.width === spec.width && pass.height === spec.height) {
    return { blob: pass.blob, filename, width: pass.width, height: pass.height };
  }

  const passImg = await loadImage(pass.dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas for social export.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Rich YUVAAN wine → plum → crimson backdrop (never ugly black/white bars!)
  const bg = ctx.createLinearGradient(0, 0, spec.width, spec.height);
  bg.addColorStop(0, '#1f0208');
  bg.addColorStop(0.45, '#4b061d');
  bg.addColorStop(0.78, '#380323');
  bg.addColorStop(1, '#180107');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, spec.width, spec.height);

  // Soft glowing magenta & warm amber ambient stage lights
  const glowTop = ctx.createRadialGradient(
    spec.width * 0.2,
    spec.height * 0.14,
    20,
    spec.width * 0.2,
    spec.height * 0.14,
    spec.width * 0.72
  );
  glowTop.addColorStop(0, 'rgba(216, 43, 136, 0.34)');
  glowTop.addColorStop(1, 'rgba(216, 43, 136, 0)');
  ctx.fillStyle = glowTop;
  ctx.fillRect(0, 0, spec.width, spec.height);

  const glowBottom = ctx.createRadialGradient(
    spec.width * 0.82,
    spec.height * 0.86,
    20,
    spec.width * 0.82,
    spec.height * 0.86,
    spec.width * 0.72
  );
  glowBottom.addColorStop(0, 'rgba(244, 140, 37, 0.24)');
  glowBottom.addColorStop(1, 'rgba(244, 140, 37, 0)');
  ctx.fillStyle = glowBottom;
  ctx.fillRect(0, 0, spec.width, spec.height);

  const isVertical = spec.height > spec.width;

  // Frame the pass cleanly with generous breathing room
  const padX = isVertical ? spec.width * 0.065 : spec.width * 0.125;
  const maxW = spec.width - padX * 2;
  const maxH = isVertical ? spec.height * 0.67 : spec.height * 0.84;

  const scale = Math.min(maxW / passImg.naturalWidth, maxH / passImg.naturalHeight);
  const drawW = passImg.naturalWidth * scale;
  const drawH = passImg.naturalHeight * scale;
  const drawX = (spec.width - drawW) / 2;
  const drawY = isVertical
    ? (spec.height - drawH) / 2 + spec.height * 0.015
    : (spec.height - drawH) / 2;

  // Soft shadow behind pass
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 20;
  traceRoundedRect(ctx, drawX, drawY, drawW, drawH, 28);
  ctx.fillStyle = '#180107';
  ctx.fill();
  ctx.restore();

  // Clip & draw pass artwork sharply
  ctx.save();
  traceRoundedRect(ctx, drawX, drawY, drawW, drawH, 28);
  ctx.clip();
  ctx.drawImage(passImg, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Subtle luminous gold-magenta edge rim
  ctx.save();
  traceRoundedRect(ctx, drawX, drawY, drawW, drawH, 28);
  ctx.strokeStyle = 'rgba(247, 169, 40, 0.42)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Vertical 9:16 header & footer typography for IG Story / WhatsApp Status
  if (isVertical) {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top eyebrow
    ctx.font = '600 28px "Oswald", "Montserrat", sans-serif';
    ctx.fillStyle = '#f7a928';
    ctx.fillText('OFFICIAL DIGITAL ATTENDEE PASS', spec.width / 2, drawY * 0.48);

    // Top heading
    ctx.font = '800 54px "Montserrat", "Poppins", sans-serif';
    ctx.fillStyle = '#faf3ef';
    ctx.fillText('YUVAAN 2026–27', spec.width / 2, drawY * 0.72);

    // Bottom footer
    const bottomMid = drawY + drawH + (spec.height - (drawY + drawH)) * 0.42;
    ctx.font = '600 32px "Poppins", sans-serif';
    ctx.fillStyle = '#faf3ef';
    ctx.fillText('4th – 8th January 2027', spec.width / 2, bottomMid);

    ctx.font = '400 25px "Poppins", sans-serif';
    ctx.fillStyle = '#dfb9c5';
    ctx.fillText(
      'AIU’s 40th North Zone Youth Festival • CGC University, Mohali',
      spec.width / 2,
      bottomMid + 44
    );
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (res) => (res ? resolve(res) : reject(new Error('Could not export social image.'))),
      'image/png',
      1.0
    );
  });

  return { blob, filename, width: spec.width, height: spec.height };
}

/**
 * Copy a PNG image blob directly to the system clipboard when supported.
 */
export async function copyImageBlobToClipboard(blob: Blob): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard?.write ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

export function canNativeShareFile(blob: Blob, filename: string): boolean {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    const file = new File([blob], filename, { type: 'image/png' });
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

/**
 * Share or transfer a formatted YUVAAN pass to a target social platform.
 * Uses native Web Share API (direct image attachment) on mobile devices, and
 * smoothly copies + downloads (+ opens composer where applicable) on desktop.
 */
export async function transferPassToPlatform(options: {
  pass: RenderedPassResult;
  formatId: SocialFormatId;
  fullName: string;
  university: string;
  profileLabel?: string | null;
  designation?: string | null;
}): Promise<string> {
  const { pass, formatId, fullName, university, profileLabel, designation } = options;
  const spec = SOCIAL_FORMATS[formatId];
  const caption = buildShareCaption(fullName, university, profileLabel, designation);
  const variant = await renderSocialVariant(pass, formatId, fullName);
  const file = new File([variant.blob], variant.filename, { type: 'image/png' });

  // 1. Mobile / supporting browsers: open native share sheet directly with the PNG file!
  if (canNativeShareFile(variant.blob, variant.filename)) {
    try {
      await navigator.share({
        title: 'YUVAAN 2026–27 Digital Attendee Pass',
        text: caption,
        files: [file],
      });
      return `Shared ${spec.label} (${spec.sublabel})!`;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'Share cancelled.';
      }
      // Fall through cleanly to copy + download fallback
    }
  }

  // 2. Desktop fallback: copy image to clipboard + trigger formatted PNG download
  const copied = await copyImageBlobToClipboard(variant.blob);
  downloadPassBlob(variant.blob, variant.filename);

  if (formatId === 'linkedin') {
    window.open(
      'https://www.linkedin.com/feed/?shareActive=true',
      '_blank',
      'noopener,noreferrer'
    );
    return copied
      ? 'LinkedIn image copied & downloaded — press Ctrl+V in your post!'
      : 'LinkedIn 1:1 PNG downloaded — upload it to your LinkedIn post!';
  }

  if (formatId === 'whatsapp-status') {
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(caption)}`,
      '_blank',
      'noopener,noreferrer'
    );
    return copied
      ? 'Status image copied & downloaded — paste or attach in WhatsApp!'
      : 'WhatsApp Status 9:16 PNG downloaded — upload it to your status!';
  }

  if (formatId === 'ig-story') {
    return copied
      ? 'IG Story (9:16) copied & downloaded — ready to post on Instagram!'
      : 'IG Story (9:16) PNG downloaded — upload directly to your story!';
  }

  return copied
    ? 'IG Post (4:5) copied & downloaded — ready to post on Instagram!'
    : 'IG Post (4:5) PNG downloaded — upload directly to Instagram!';
}
