/**
 * YUVAAN 2026–27 Official Pass Template Configuration
 * --------------------------------------------------------------------------
 * Single source of truth for BOTH the live preview and the high-resolution
 * PNG export. All coordinates and sizes are normalized percentages (0–100)
 * relative to the template image dimensions (`public/templates/pass-template.jpg`,
 * native 819×1024, exported crisp at 1080×1350).
 */

export interface PhotoSlotConfig {
  /** Left edge as % of template width (0–100) */
  x: number;
  /** Top edge as % of template height (0–100) */
  y: number;
  /** Slot width as % of template width (0–100) */
  width: number;
  /** Slot height as % of template height (0–100) */
  height: number;
  /** Frame shape used to clip the uploaded photograph */
  shape: 'rect' | 'rounded' | 'circle' | 'octagon';
  /** Corner radius as % of slot width (used when shape === 'rounded') */
  borderRadiusPercent: number;
  /** Corner bevel cut as % of slot width (used when shape === 'octagon') */
  chamferPercent?: number;
  /**
   * Vertical focal point for object-fit: cover cropping.
   * 0 = top-aligned (keeps heads/faces visible), 0.5 = center, 1 = bottom.
   */
  objectPositionY: number;
  /** Optional frame border color (set to undefined when the template draws its own frame) */
  borderColor?: string;
  /** Border thickness as % of template width */
  borderWidthPercent?: number;
  /** Fallback fill shown before a photo is uploaded */
  backgroundColor?: string;
}

export interface TextSlotConfig {
  /** Left edge of the text bounding box as % of template width (0–100) */
  x: number;
  /** Top edge of the text bounding box as % of template height (0–100) */
  y: number;
  /** Maximum width of the text bounding box as % of template width (0–100) */
  width: number;
  /** Maximum height allocated to the text block as % of template height (0–100) */
  maxHeight: number;
  /** Horizontal alignment inside the bounding box */
  align: 'left' | 'center' | 'right';
  /** Vertical alignment inside the bounding box (defaults to 'top') */
  verticalAlign?: 'top' | 'middle';
  /** Optional subtle drop shadow for light text on dark ribbons */
  shadowColor?: string;
  /** CSS font-family stack (ensure loaded in index.html if custom) */
  fontFamily: string;
  /** Preferred font size as % of template width */
  fontSizePercent: number;
  /** Minimum font size when auto-shrinking long text (% of template width) */
  minFontSizePercent: number;
  /** Font weight (400–800) */
  fontWeight: number;
  /** Text hex color */
  color: string;
  /** Line-height multiplier */
  lineHeight: number;
  /** Optional letter spacing in em units */
  letterSpacingEm?: number;
  /** Text casing transform */
  textTransform?: 'none' | 'uppercase' | 'capitalize';
  /** Maximum wrapped lines allowed before truncating with ellipsis */
  maxLines: number;
  /** Preview placeholder text shown before the user types */
  placeholder: string;
}

export interface RibbonBadgeConfig {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  fontFamily: string;
  fontSizePercent: number;
  fontWeight: number;
  letterSpacingEm: number;
  italic?: boolean;
}

export interface HeadlineOverlayConfig {
  lines: readonly string[];
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  fontFamily: string;
  fontSizePercent: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacingEm: number;
  italic?: boolean;
}

export interface PassTemplateConfig {
  /** Public URL to the official designer pass artwork */
  templateUrl: string;
  /** False once official designer artwork is installed */
  isPlaceholderTemplate: boolean;
  /** Natural dimensions / aspect fallback before image loads */
  fallbackWidth: number;
  fallbackHeight: number;
  /** Target high-resolution export dimensions (4:5 crisp PNG) */
  exportWidth: number;
  exportHeight: number;
  /** Prefix for the downloaded PNG filename */
  outputFilePrefix: string;
  /** Optional headline rendered in the upper white panel area */
  headline?: HeadlineOverlayConfig;
  /** Optional badge label rendered inside the template's dark purple ribbon */
  ribbonBadge?: RibbonBadgeConfig;
  /** Optional horizontal accent bar rendered ONLY in placeholder template mode */
  placeholderDivider?: {
    y: number;
    width: number;
    height: number;
    color: string;
  };
  validation: {
    maxFileSizeMB: number;
    allowedTypes: readonly string[];
    maxNameLength: number;
    maxUniversityLength: number;
  };
  slots: {
    photo: PhotoSlotConfig;
    name: TextSlotConfig;
    university: TextSlotConfig;
  };
}

export const PASS_TEMPLATE_CONFIG: PassTemplateConfig = {
  templateUrl: '/templates/pass-template-clean.png',
  isPlaceholderTemplate: false,
  fallbackWidth: 819,
  fallbackHeight: 1024,
  exportWidth: 1080,
  exportHeight: 1350,
  outputFilePrefix: 'yuvaan-2026-pass',
  headline: {
    lines: ['I AM ATTENDING', 'YUVAAN 2026–27!!'],
    x: 47.4,
    y: 34.4,
    width: 48.0,
    height: 10.6,
    color: '#190C3E',
    fontFamily: '"Oswald", "Montserrat", sans-serif',
    fontSizePercent: 4.55,
    fontWeight: 700,
    lineHeight: 1.06,
    letterSpacingEm: 0.025,
    italic: true,
  },
  validation: {
    maxFileSizeMB: 10,
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxNameLength: 60,
    maxUniversityLength: 90,
  },
  slots: {
    photo: {
      /** Exact inner bounds of the white glowing octagonal frame (819×1024 measured) */
      x: 8.55,
      y: 36.33,
      width: 34.67,
      height: 36.33,
      shape: 'octagon',
      borderRadiusPercent: 0,
      chamferPercent: 10.6,
      objectPositionY: 0.22,
      backgroundColor: 'transparent',
    },
    name: {
      /** Centered directly inside the slanted dark purple ribbon */
      x: 51.6,
      y: 47.0,
      width: 40.0,
      maxHeight: 6.1,
      align: 'center',
      verticalAlign: 'middle',
      shadowColor: 'rgba(20, 0, 35, 0.6)',
      fontFamily: '"Montserrat", "Poppins", sans-serif',
      fontSizePercent: 3.35,
      minFontSizePercent: 1.45,
      fontWeight: 800,
      color: '#FFFFFF',
      lineHeight: 1.05,
      letterSpacingEm: 0.05,
      textTransform: 'uppercase',
      maxLines: 1,
      placeholder: 'Your Name',
    },
    university: {
      /** Generous hero zone between the purple ribbon and "4TH – 8TH JANUARY 2027" */
      x: 47.4,
      y: 57.6,
      width: 48.0,
      maxHeight: 17.5,
      align: 'center',
      verticalAlign: 'middle',
      /** Dynamically overridden per university's matched font preset */
      fontFamily: '"Oswald", "Montserrat", sans-serif',
      fontSizePercent: 4.15,
      minFontSizePercent: 2.3,
      fontWeight: 600,
      color: '#7A1230',
      lineHeight: 1.22,
      letterSpacingEm: 0.035,
      textTransform: 'none',
      maxLines: 2,
      placeholder: 'University Name',
    },
  },
};

export const BRAND_ASSETS = {
  cgcLogo: '/assets/cgc-logo.png',
  aiuLogo: '/assets/aiu-logo.png',
  yuvaanLogo: '/assets/yuvaan-logo.png',
  yuvaanBanner: '/assets/yuvaan-banner-clean.png',
} as const;
