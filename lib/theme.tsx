import type { ComponentType, CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ThemeSkinId =
  | "echoes-of-euphoria"
  | "tradition-meets-tomorrow"
  | "beyond-the-ordinary"
  | "retro-reimagined"
  | "a-symphony-of-dreams";

export type MotionTempKey = "buoyant-flow";
export type MotionWeightKey = "weightless";
export type CursorShapeKey = "halo-ring";
export type GrainTextureType = "linen-weave";

export interface MotifInteractiveProps {
  className?: string;
  drawClass?: string;
  reactiveEnergy?: number;
  beatProgress?: number;
}

export interface HeroArtworkProps {
  className?: string;
  interactive?: boolean;
}

export interface ThemeSkin {
  id: ThemeSkinId;
  label: string;
  shortLabel: string;
  tagline: string;
  palette: {
    canvas: {
      h: number;
      s: number;
      l: number;
      surfaceHsl: string;
      elevatedHsl: string;
      borderHsl: string;
      borderStrongHsl: string;
      themeColorHex: string;
    };
    ink: {
      h: number;
      s: number;
      l: number;
      mutedHsl: string;
      subtleHsl: string;
      invertedHsl: string;
    };
    accent: {
      h: number;
      s: number;
      l: number;
      hoverHsl: string;
      onAccentHsl: string;
      softHsla: string;
    };
    highlight: {
      h: number;
      s: number;
      l: number;
      onHighlightHsl: string;
      softHsla: string;
    };
    grain: {
      enabled: boolean;
      opacity: number;
      blendMode: "multiply" | "soft-light" | "overlay";
      textureType: GrainTextureType;
    };
  };
  fonts: {
    displayFamily: string;
    bodyFamily: string;
    displayVar: string;
    bodyVar: string;
    displayWeights: [number, number, number];
    bodyWeights: [number, number, number];
    displayLeading: number;
    displayTracking: string;
    uppercaseDisplay?: boolean;
  };
  motifs: {
    Crest: ComponentType<{ className?: string; label?: string }>;
    Divider: ComponentType<{ className?: string }>;
    CornerFrame: ComponentType<{ className?: string }>;
    InteractiveRing: ComponentType<MotifInteractiveProps>;
    HeroArtwork: ComponentType<HeroArtworkProps>;
  };
  imageTreatment: {
    frameStyle: "sunlit-halo";
    cssFilter: string;
    scrimColorHsla: string;
    duotoneInkVar: string;
    duotonePaperVar: string;
  };
  playable: {
    instrumentTitle: string;
    instrumentSubtitle: string;
    strings: {
      count: number;
      labels: string[];
      tuningHz: number[];
      waveProfile: "warm-supersaw-pad";
      strokeStyle: "glow-filament";
    };
    pads: {
      count: number;
      labels: string[];
      shape: "radial-wave";
      synthPreset: "euphoric-sub-chime";
      rippleStyle: "aurora-bloom";
    };
  };
  motion: {
    tempo: MotionTempKey;
    weight: MotionWeightKey;
    beatClock: {
      bpm: number;
      beatsPerCycle: 16;
      accentBeats: readonly number[];
    };
    durations: {
      instant: number;
      fast: number;
      base: number;
      slow: number;
      preloaderDesktop: number;
      preloaderMobile: number;
    };
    easings: {
      press: readonly [number, number, number, number];
      settle: readonly [number, number, number, number];
      whip: readonly [number, number, number, number];
      inkSpread: readonly [number, number, number, number];
      drift: readonly [number, number, number, number];
      gsapPress: string;
      gsapSettle: string;
      gsapWhip: string;
      gsapInkSpread: string;
    };
    spring: {
      stiffness: number;
      damping: number;
      mass: number;
    };
    staggerLine: number;
    staggerSpatialStep: number;
    cursorShape: CursorShapeKey;
    routeWipeStyle: "radial-iris";
  };
  copy: {
    themeName: string;
    themeBadge: string;
    heroEyebrow: string;
    subheadline: string;
    marqueeLine: string;
    posterCaption: string;
    sectionIntros: {
      about: string;
      playable: string;
      events: string;
      sponsors: string;
    };
  };
  logoSlot: {
    preferredPlacement: "orbit-center";
    defaultVariant: "lockup" | "wordmark" | "compact" | "monogram";
  };
}

function EuphoriaCrest({ className, label = "U27" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="22" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="32" cy="32" r="15" stroke="var(--color-highlight)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fill="currentColor"
        fontSize="12"
        fontWeight="700"
        fontFamily="var(--font-display), sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

function EuphoriaDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 960 24" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("h-5 w-full text-accent", className)}>
      <path d="M0 12 Q80 2 160 12 T320 12 T480 12 T640 12 T800 12 T960 12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="480" cy="12" r="5" fill="var(--color-accent)" />
    </svg>
  );
}

function EuphoriaCornerFrame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 20" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("w-full text-accent", className)}>
      <path d="M12 18 Q90 2 180 10 Q270 18 348 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EuphoriaInteractiveRing({ className, drawClass = "hero-motif-draw" }: MotifInteractiveProps) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      {[168, 140, 112, 84, 56].map((r, i) => (
        <circle
          key={r}
          cx="180"
          cy="180"
          r={r}
          stroke={i % 2 === 0 ? "var(--color-accent)" : "var(--color-text)"}
          strokeOpacity={0.62 - i * 0.08}
          strokeWidth={i === 1 ? "2" : "1.3"}
          className={drawClass}
        />
      ))}
    </svg>
  );
}

function EuphoriaHeroArt({ className }: HeroArtworkProps) {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className={cn("h-full w-full", className)}>
      <rect width="640" height="400" fill="var(--color-bg)" />
      <circle cx="320" cy="210" r="145" fill="var(--color-highlight-soft)" />
      <circle cx="320" cy="210" r="105" stroke="var(--color-accent)" strokeWidth="2.5" strokeOpacity="0.7" />
      <circle cx="320" cy="210" r="65" fill="var(--color-accent)" />
      <path d="M40 330 Q200 260 320 315 T600 285" stroke="var(--color-text)" strokeWidth="3" />
    </svg>
  );
}

export const echoesOfEuphoriaSkin: ThemeSkin = {
  id: "echoes-of-euphoria",
  label: "Echoes of Euphoria",
  shortLabel: "Euphoria",
  tagline: "Theme: Echoes of Euphoria · Where Sound, Movement & Flame Converge",
  palette: {
    canvas: {
      h: 32,
      s: 52,
      l: 95,
      surfaceHsl: "hsl(30, 44%, 90%)",
      elevatedHsl: "hsl(32, 60%, 98%)",
      borderHsl: "hsl(24, 24%, 79%)",
      borderStrongHsl: "hsl(18, 22%, 52%)",
      themeColorHex: "#FAF1E8",
    },
    ink: {
      h: 14,
      s: 22,
      l: 15,
      mutedHsl: "hsl(16, 16%, 30%)",
      subtleHsl: "hsl(16, 14%, 40%)",
      invertedHsl: "hsl(32, 52%, 96%)",
    },
    accent: {
      h: 8,
      s: 79,
      l: 44,
      hoverHsl: "hsl(8, 84%, 38%)",
      onAccentHsl: "hsl(32, 60%, 98%)",
      softHsla: "hsla(8, 79%, 44%, 0.14)",
    },
    highlight: {
      h: 38,
      s: 95,
      l: 54,
      onHighlightHsl: "hsl(14, 22%, 12%)",
      softHsla: "hsla(38, 95%, 54%, 0.18)",
    },
    grain: {
      enabled: true,
      opacity: 0.03,
      blendMode: "multiply",
      textureType: "linen-weave",
    },
  },
  fonts: {
    displayFamily: "Bricolage Grotesque",
    bodyFamily: "DM Sans",
    displayVar: "var(--font-display-euphoria)",
    bodyVar: "var(--font-sans-dm)",
    displayWeights: [600, 700, 800],
    bodyWeights: [400, 500, 600],
    displayLeading: 0.9,
    displayTracking: "-0.035em",
  },
  motifs: {
    Crest: EuphoriaCrest,
    Divider: EuphoriaDivider,
    CornerFrame: EuphoriaCornerFrame,
    InteractiveRing: EuphoriaInteractiveRing,
    HeroArtwork: EuphoriaHeroArt,
  },
  imageTreatment: {
    frameStyle: "sunlit-halo",
    cssFilter: "saturate(1.06) brightness(1.01)",
    scrimColorHsla: "hsla(14, 28%, 14%, 0.68)",
    duotoneInkVar: "var(--color-text)",
    duotonePaperVar: "var(--color-bg)",
  },
  playable: {
    instrumentTitle: "Goonj Echo Field",
    instrumentSubtitle: "Swipe resonant strings or tap pads to cascade sunlit chords",
    strings: {
      count: 6,
      labels: ["Dawn", "Sun", "Pulse", "Chorus", "Roar", "Encore"],
      tuningHz: [174.61, 220.0, 261.63, 293.66, 349.23, 440.0],
      waveProfile: "warm-supersaw-pad",
      strokeStyle: "glow-filament",
    },
    pads: {
      count: 4,
      labels: ["Clap", "Swell", "Cheer", "Drop"],
      shape: "radial-wave",
      synthPreset: "euphoric-sub-chime",
      rippleStyle: "aurora-bloom",
    },
  },
  motion: {
    tempo: "buoyant-flow",
    weight: "weightless",
    beatClock: {
      bpm: 120,
      beatsPerCycle: 16,
      accentBeats: [1, 5, 9, 13],
    },
    durations: {
      instant: 0.14,
      fast: 0.26,
      base: 0.5,
      slow: 0.82,
      preloaderDesktop: 1.45,
      preloaderMobile: 0.88,
    },
    easings: {
      press: [0.16, 1, 0.3, 1],
      settle: [0.2, 0.95, 0.35, 1],
      whip: [0.8, 0, 0.2, 1],
      inkSpread: [0.19, 1, 0.22, 1],
      drift: [0.42, 0, 0.58, 1],
      gsapPress: "power4.out",
      gsapSettle: "power3.out",
      gsapWhip: "power4.inOut",
      gsapInkSpread: "expo.out",
    },
    spring: {
      stiffness: 290,
      damping: 22,
      mass: 0.82,
    },
    staggerLine: 0.055,
    staggerSpatialStep: 0.04,
    cursorShape: "halo-ring",
    routeWipeStyle: "radial-iris",
  },
  copy: {
    themeName: "Echoes of Euphoria",
    themeBadge: "29–30 Jan 2027 • MCKVIE Campus",
    heroEyebrow: "Annual Cultural Program · MCKV Institute of Engineering",
    subheadline:
      "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering, celebrating music, dance, art, fashion, creativity, and student talent.",
    marqueeLine:
      "29 & 30 JANUARY 2027 • MCKVIE CAMPUS, LILUAH, HOWRAH • MUSIC • DANCE • ART • FASHION • CREATIVITY • STUDENT TALENT",
    posterCaption: "UTOPIA 2K27 • MCKVIE Campus, Liluah",
    sectionIntros: {
      about: "Every voice in the courtyard multiplying the energy on stage.",
      playable: "Trigger sunlit harmonic chords and watch acoustic echoes radiate.",
      events: "On-stage and off-stage competitions alongside three major live performances.",
      sponsors: "High-visibility campus partnerships at MCKV Institute of Engineering.",
    },
  },
  logoSlot: {
    preferredPlacement: "orbit-center",
    defaultVariant: "lockup",
  },
};

export const DEFAULT_SKIN_ID: ThemeSkinId = "echoes-of-euphoria";
export const activeSkin: ThemeSkin = echoesOfEuphoriaSkin;

export function getSkinById(id?: string | null): ThemeSkin {
  void id;
  return echoesOfEuphoriaSkin;
}

export function applySkinToDocument(skin: ThemeSkin): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", skin.id);
  root.setAttribute("data-skin", skin.id);

  const { palette, fonts, motion } = skin;
  root.style.setProperty("--paper-h", String(palette.canvas.h));
  root.style.setProperty("--paper-s", `${palette.canvas.s}%`);
  root.style.setProperty(
    "--color-bg",
    `hsl(${palette.canvas.h}, ${palette.canvas.s}%, ${palette.canvas.l}%)`
  );
  root.style.setProperty("--color-surface", palette.canvas.surfaceHsl);
  root.style.setProperty("--color-surface-elevated", palette.canvas.elevatedHsl);
  root.style.setProperty("--color-border", palette.canvas.borderHsl);
  root.style.setProperty("--color-border-strong", palette.canvas.borderStrongHsl);

  root.style.setProperty("--ink-h", String(palette.ink.h));
  root.style.setProperty("--ink-s", `${palette.ink.s}%`);
  root.style.setProperty(
    "--color-text",
    `hsl(${palette.ink.h}, ${palette.ink.s}%, ${palette.ink.l}%)`
  );
  root.style.setProperty("--color-text-muted", palette.ink.mutedHsl);
  root.style.setProperty("--color-text-subtle", palette.ink.subtleHsl);
  root.style.setProperty("--color-ink-inverted", palette.ink.invertedHsl);

  root.style.setProperty("--accent-h", String(palette.accent.h));
  root.style.setProperty("--accent-s", `${palette.accent.s}%`);
  root.style.setProperty("--accent-l", `${palette.accent.l}%`);
  root.style.setProperty(
    "--color-accent",
    `hsl(${palette.accent.h}, ${palette.accent.s}%, ${palette.accent.l}%)`
  );
  root.style.setProperty("--color-accent-hover", palette.accent.hoverHsl);
  root.style.setProperty("--color-accent-ink", palette.accent.onAccentHsl);
  root.style.setProperty("--color-accent-soft", palette.accent.softHsla);

  root.style.setProperty("--highlight-h", String(palette.highlight.h));
  root.style.setProperty("--highlight-s", `${palette.highlight.s}%`);
  root.style.setProperty("--highlight-l", `${palette.highlight.l}%`);
  root.style.setProperty(
    "--color-highlight",
    `hsl(${palette.highlight.h}, ${palette.highlight.s}%, ${palette.highlight.l}%)`
  );
  root.style.setProperty("--color-highlight-ink", palette.highlight.onHighlightHsl);
  root.style.setProperty("--color-highlight-soft", palette.highlight.softHsla);

  root.style.setProperty("--grain-opacity", palette.grain.enabled ? String(palette.grain.opacity) : "0");
  root.style.setProperty("--font-display", fonts.displayVar);
  root.style.setProperty("--font-sans", fonts.bodyVar);
  root.style.setProperty("--display-leading", String(fonts.displayLeading));
  root.style.setProperty("--display-tracking", fonts.displayTracking);

  root.style.setProperty("--ease-enter", `cubic-bezier(${motion.easings.press.join(",")})`);
  root.style.setProperty("--ease-emphasized", `cubic-bezier(${motion.easings.whip.join(",")})`);
}

export function getSkinRootStyle(skin: ThemeSkin): CSSProperties {
  return {
    "--font-display": skin.fonts.displayVar,
    "--font-sans": skin.fonts.bodyVar,
    "--grain-opacity": skin.palette.grain.enabled ? String(skin.palette.grain.opacity) : "0",
  } as CSSProperties;
}
