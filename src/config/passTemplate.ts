/**
 * YUVAAN 2026–27 Official Pass Template Configuration
 * --------------------------------------------------------------------------
 * Single source of truth for BOTH the live preview and the high-resolution
 * PNG export across all 4 participant profiles:
 *   - Participant (standard pass template)
 *   - Student Accompanist (standard pass template)
 *   - Professional Accompanist (standard pass template)
 *   - Team Manager (dedicated Team Manager pass template)
 */

export type PassProfileId =
  | 'participant'
  | 'student-accompanist'
  | 'professional-accompanist'
  | 'team-manager'
  | 'director'
  | 'host'
  | 'organiser';

export interface PassProfileOption {
  id: PassProfileId;
  label: string;
  shortLabel: string;
  description: string;
  templateKey: 'standard' | 'team-manager';
}

export const PASS_PROFILES: readonly PassProfileOption[] = [
  {
    id: 'participant',
    label: 'Participant',
    shortLabel: 'Participant',
    description: 'Competing artist',
    templateKey: 'standard',
  },
  {
    id: 'student-accompanist',
    label: 'Student Accompanist',
    shortLabel: 'Student Accomp.',
    description: 'Student artist',
    templateKey: 'standard',
  },
  {
    id: 'professional-accompanist',
    label: 'Professional Accompanist',
    shortLabel: 'Prof. Accomp.',
    description: 'Music / art support',
    templateKey: 'standard',
  },
  {
    id: 'team-manager',
    label: 'Team Manager',
    shortLabel: 'Team Manager',
    description: 'Special pass',
    templateKey: 'team-manager',
  },
  {
    id: 'director',
    label: 'Director',
    shortLabel: 'Director',
    description: 'Leadership / head',
    templateKey: 'standard',
  },
  {
    id: 'host',
    label: 'Host',
    shortLabel: 'Host',
    description: 'Event anchor / host',
    templateKey: 'standard',
  },
  {
    id: 'organiser',
    label: 'Organiser',
    shortLabel: 'Organiser',
    description: 'Organising committee',
    templateKey: 'standard',
  },
];

export function getProfileById(
  id: PassProfileId | null
): PassProfileOption | null {
  if (!id) return null;
  return PASS_PROFILES.find((p) => p.id === id) ?? null;
}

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
  borderColor?: string;
  borderWidthPercent?: number;
  backgroundColor?: string;
}

export interface TextSlotConfig {
  x: number;
  y: number;
  width: number;
  maxHeight: number;
  align: 'left' | 'center' | 'right';
  verticalAlign?: 'top' | 'middle';
  shadowColor?: string;
  fontFamily: string;
  fontSizePercent: number;
  minFontSizePercent: number;
  fontWeight: number;
  color: string;
  lineHeight: number;
  letterSpacingEm?: number;
  textTransform?: 'none' | 'uppercase' | 'capitalize';
  maxLines: number;
  placeholder: string;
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

export interface LogoOverlayConfig {
  src: string;
  alt: string;
  /** Left edge as % of template width */
  x: number;
  /** Top edge as % of template height */
  y: number;
  /** Square diameter as % of template width */
  widthPercent: number;
  /** Optional thin outer ring color for crisp contrast */
  ringColor?: string;
}

export interface WatermarkOverlayConfig {
  src: string;
  alt: string;
  /** Left edge as % of template width */
  x: number;
  /** Top edge as % of template height */
  y: number;
  /** Width as % of template width (height preserves natural aspect ratio) */
  widthPercent: number;
  /** Subtle low opacity (0–1) */
  opacity: number;
}

export interface RolePillConfig {
  centerX: number;
  y: number;
  maxWidth: number;
  height: number;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontFamily: string;
  fontSizePercent: number;
  fontWeight: number;
  letterSpacingEm: number;
}

export interface FromConnectorConfig {
  text: string;
  centerX: number;
  y: number;
  height: number;
  lineWidthPercent: number;
  lineColor: string;
  color: string;
  fontFamily: string;
  fontSizePercent: number;
}

export interface PassTemplateConfig {
  templateKey: 'standard' | 'team-manager';
  templateUrl: string;
  isPlaceholderTemplate: boolean;
  fallbackWidth: number;
  fallbackHeight: number;
  exportWidth: number;
  exportHeight: number;
  outputFilePrefix: string;
  headline?: HeadlineOverlayConfig;
  logoOverlay?: LogoOverlayConfig;
  watermark?: WatermarkOverlayConfig;
  fromConnector?: FromConnectorConfig;
  rolePill?: RolePillConfig;
  /** Compact spacing overrides applied ONLY when the user fills in a designation */
  withDesignation?: {
    nameY?: number;
    nameMaxHeight?: number;
    designation: TextSlotConfig;
    fromY: number;
    fromHeight: number;
    fromFontSizePercent: number;
    universityY: number;
    universityMaxHeight: number;
    universityFontSizePercent: number;
  };
  validation: {
    maxFileSizeMB: number;
    allowedTypes: readonly string[];
    maxNameLength: number;
    maxDesignationLength: number;
    maxUniversityLength: number;
  };
  slots: {
    photo: PhotoSlotConfig;
    name: TextSlotConfig;
    university: TextSlotConfig;
  };
}

const SHARED_VALIDATION = {
  maxFileSizeMB: 10,
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp'] as const,
  maxNameLength: 60,
  maxDesignationLength: 48,
  maxUniversityLength: 90,
};

/**
 * Standard Pass Template
 * Used for Participant, Student Accompanist, and Professional Accompanist.
 */
export const STANDARD_PASS_TEMPLATE: PassTemplateConfig = {
  templateKey: 'standard',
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
  logoOverlay: {
    /** Official AIU seal centered dead-under the octagonal photo frame */
    src: '/assets/aiu-seal-badge.png',
    alt: 'Association of Indian Universities',
    x: 17.13,
    y: 77.6,
    widthPercent: 17.5,
    ringColor: 'rgba(255, 255, 255, 0.86)',
  },
  watermark: {
    /** Dark burgundy DSA media crew watermark between AIU seal and 4–8 Jan dates */
    src: '/assets/dsa-watermark-dark.png',
    alt: 'DSA media crew',
    x: 46.4,
    y: 77.4,
    widthPercent: 14.8,
    opacity: 0.42,
  },
  fromConnector: {
    text: 'from',
    centerX: 71.4,
    y: 54.85,
    height: 3.6,
    lineWidthPercent: 7.0,
    lineColor: 'rgba(122, 18, 48, 0.45)',
    color: '#8E1C40',
    fontFamily: '"Libre Baskerville", Georgia, serif',
    fontSizePercent: 3.05,
  },
  rolePill: {
    centerX: 71.4,
    y: 72.6,
    maxWidth: 44.0,
    height: 4.3,
    bgColor: '#48082C',
    textColor: '#FFFFFF',
    borderColor: 'rgba(247, 169, 40, 0.65)',
    fontFamily: '"Oswald", "Montserrat", sans-serif',
    fontSizePercent: 2.35,
    fontWeight: 600,
    letterSpacingEm: 0.09,
  },
  withDesignation: {
    designation: {
      x: 47.4,
      y: 53.9,
      width: 48.0,
      maxHeight: 3.1,
      align: 'center',
      verticalAlign: 'middle',
      fontFamily: '"Poppins", system-ui, sans-serif',
      fontSizePercent: 2.3,
      minFontSizePercent: 1.5,
      fontWeight: 600,
      color: '#3A1459',
      lineHeight: 1.1,
      letterSpacingEm: 0.01,
      textTransform: 'none',
      maxLines: 1,
      placeholder: 'Designation',
    },
    fromY: 57.6,
    fromHeight: 3.0,
    fromFontSizePercent: 2.6,
    universityY: 61.3,
    universityMaxHeight: 9.8,
    universityFontSizePercent: 3.85,
  },
  validation: SHARED_VALIDATION,
  slots: {
    photo: {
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
      /** Clean balanced hero zone below "— from —" and above the role badge */
      x: 47.4,
      y: 60.2,
      width: 48.0,
      maxHeight: 10.8,
      align: 'center',
      verticalAlign: 'middle',
      fontFamily: '"Oswald", "Montserrat", sans-serif',
      fontSizePercent: 4.1,
      minFontSizePercent: 2.35,
      fontWeight: 600,
      color: '#7A1230',
      lineHeight: 1.2,
      letterSpacingEm: 0.035,
      textTransform: 'none',
      maxLines: 2,
      placeholder: 'University Name',
    },
  },
};

/**
 * Team Manager Pass Template (1599 × 2000 native 4:5)
 * Used exclusively when the user selects "Team Manager".
 */
export const TEAM_MANAGER_PASS_TEMPLATE: PassTemplateConfig = {
  templateKey: 'team-manager',
  templateUrl: '/templates/pass-template-team-manager.jpg',
  isPlaceholderTemplate: false,
  fallbackWidth: 1599,
  fallbackHeight: 2000,
  exportWidth: 1080,
  exportHeight: 1350,
  outputFilePrefix: 'yuvaan-2026-team-manager-pass',
  logoOverlay: {
    /** Transparent crimson AIU emblem centered cleanly on the open cream axis (70.5%) */
    src: '/assets/aiu-seal-maroon.png',
    alt: 'Association of Indian Universities',
    x: 64.4,
    y: 71.4,
    widthPercent: 12.2,
  },
  watermark: {
    /** Dark burgundy DSA media crew watermark between AIU seal and 4–8 Jan calendar */
    src: '/assets/dsa-watermark-dark.png',
    alt: 'DSA media crew',
    x: 45.8,
    y: 74.6,
    widthPercent: 16.5,
    opacity: 0.44,
  },
  fromConnector: {
    text: 'from',
    centerX: 70.5,
    y: 57.0,
    height: 3.6,
    lineWidthPercent: 6.8,
    lineColor: 'rgba(91, 6, 30, 0.4)',
    color: '#8E1C40',
    fontFamily: '"Libre Baskerville", Georgia, serif',
    fontSizePercent: 2.95,
  },
  withDesignation: {
    nameY: 48.2,
    nameMaxHeight: 6.1,
    designation: {
      x: 46.5,
      y: 54.6,
      width: 48.0,
      maxHeight: 2.9,
      align: 'center',
      verticalAlign: 'middle',
      fontFamily: '"Poppins", system-ui, sans-serif',
      fontSizePercent: 2.25,
      minFontSizePercent: 1.45,
      fontWeight: 600,
      color: '#5C2C3A',
      lineHeight: 1.1,
      letterSpacingEm: 0.01,
      textTransform: 'none',
      maxLines: 1,
      placeholder: 'Designation',
    },
    fromY: 58.1,
    fromHeight: 2.9,
    fromFontSizePercent: 2.55,
    universityY: 61.5,
    universityMaxHeight: 8.8,
    universityFontSizePercent: 3.7,
  },
  validation: SHARED_VALIDATION,
  slots: {
    photo: {
      /** Measured exact inner edges on 1599×2000 Team Manager artwork */
      x: 5.0,
      y: 36.8,
      width: 34.77,
      height: 36.8,
      shape: 'octagon',
      borderRadiusPercent: 0,
      chamferPercent: 10.2,
      objectPositionY: 0.22,
      backgroundColor: 'transparent',
    },
    name: {
      /** Centered on the right cream panel axis (70.54%) below "— 2026-27 —" */
      x: 46.5,
      y: 49.0,
      width: 48.0,
      maxHeight: 6.8,
      align: 'center',
      verticalAlign: 'middle',
      fontFamily: '"Libre Baskerville", Georgia, serif',
      fontSizePercent: 4.35,
      minFontSizePercent: 2.35,
      fontWeight: 700,
      color: '#5B061E',
      lineHeight: 1.18,
      letterSpacingEm: -0.01,
      textTransform: 'none',
      maxLines: 2,
      placeholder: 'Manager Name',
    },
    university: {
      /** Centered cleanly between "— from —" and the official AIU seal */
      x: 46.5,
      y: 61.8,
      width: 48.0,
      maxHeight: 8.8,
      align: 'center',
      verticalAlign: 'middle',
      fontFamily: '"Oswald", "Montserrat", sans-serif',
      fontSizePercent: 3.85,
      minFontSizePercent: 2.2,
      fontWeight: 600,
      color: '#0F2D59',
      lineHeight: 1.18,
      letterSpacingEm: 0.035,
      textTransform: 'none',
      maxLines: 2,
      placeholder: 'University Name',
    },
  },
};

export function getTemplateConfigForProfile(
  profile: PassProfileId | null
): PassTemplateConfig {
  if (profile === 'team-manager') {
    return TEAM_MANAGER_PASS_TEMPLATE;
  }
  return STANDARD_PASS_TEMPLATE;
}

export const PASS_TEMPLATE_CONFIG = STANDARD_PASS_TEMPLATE;

export const BRAND_ASSETS = {
  cgcLogo: '/assets/cgc-logo.png',
  aiuLogo: '/assets/aiu-logo.png',
  aiuSealBadge: '/assets/aiu-seal-badge.png',
  yuvaanLogo: '/assets/yuvaan-logo.png',
  yuvaanBanner: '/assets/yuvaan-banner-clean.png',
} as const;
