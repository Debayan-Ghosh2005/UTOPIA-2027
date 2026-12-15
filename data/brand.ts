// BRAND ASSET REGISTRY — Single source of truth for the <Logo />, Favicon, and OG Cards.
// Replace only this file and /public/brand/* once the logo competition winner is chosen.

export interface BrandAssetsConfig {
  /** Flip to true only after dropping final SVGs into /public/brand/ */
  isFinalLogo: boolean;
  wordmarkPrimary: string;
  wordmarkYear: string;
  monogramText: string;
  placeholderAriaLabel: string;
  placeholderNotice: string;
  assets: {
    logoColorSvg: string;
    logoMonoInkSvg: string;
    logoMonoLightSvg: string;
    markColorSvg: string;
    markMonoSvg: string;
    favicon512Png: string;
    ogBadgeSvg: string;
    officialLogoJpg: string;
  };
  clearSpaceRatio: number; // minimum 0.5x emblem height padding
  minWidthPx: {
    lockup: number;
    monogram: number;
  };
}

export const BRAND_ASSETS: BrandAssetsConfig = {
  isFinalLogo: true,
  wordmarkPrimary: "UTOPIA",
  wordmarkYear: "2K27",
  monogramText: "U2K27",
  placeholderAriaLabel: "UTOPIA 2K27 — MCKV Institute of Engineering Official Logo",
  placeholderNotice: "Theme: Echoes of Euphoria · 29–30 January 2027",
  assets: {
    logoColorSvg: "/brand/official-logo.jpg",
    logoMonoInkSvg: "/brand/official-logo.jpg",
    logoMonoLightSvg: "/brand/official-logo.jpg",
    markColorSvg: "/brand/official-logo.jpg",
    markMonoSvg: "/brand/official-logo.jpg",
    favicon512Png: "/brand/official-logo.jpg",
    ogBadgeSvg: "/brand/official-logo.jpg",
    officialLogoJpg: "/brand/official-logo.jpg",
  },
  clearSpaceRatio: 0.5,
  minWidthPx: {
    lockup: 112,
    monogram: 24,
  },
};

// Sampled from the approved UTOPIA 2K27 logo. Ember ink is a darker UI tint.
export const FESTIVAL_COLORS = {
  cocoa: "#2f1e17",
  ember: "#ef4136",
  parchment: "#f2eae1",
  emberInk: "#9c3027",
} as const;
