"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useSkin } from "@/components/skins/SkinProvider";
import { audioEngine, beatClock, useDeviceCapabilities } from "@/lib/motion";

export type MistPhase = "idle" | "entering" | "leaving";

gsap.registerPlugin(ScrollTrigger);

export interface MotionLayersState {
  grain: boolean;
  idle: boolean;
  parallax: boolean;
  customCursor: boolean;
  webgl: boolean;
}

const DEFAULT_LAYERS: MotionLayersState = {
  grain: true,
  idle: true,
  parallax: true,
  customCursor: true,
  webgl: true,
};

interface MotionContextValue {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  soundEnabled: boolean;
  enterWithSound: () => Promise<void>;
  enterWithoutSound: () => void;
  toggleSound: () => Promise<void>;
  navigateWithTransition: (href: string) => void;
  isTransitioning: boolean;
  mistPhase: MistPhase;
  layers: MotionLayersState;
  toggleLayer: (key: keyof MotionLayersState) => void;
}

const MotionContext = createContext<MotionContextValue>({
  preloaderDone: true,
  setPreloaderDone: () => {},
  soundEnabled: false,
  enterWithSound: async () => {},
  enterWithoutSound: () => {},
  toggleSound: async () => {},
  navigateWithTransition: () => {},
  isTransitioning: false,
  mistPhase: "idle",
  layers: DEFAULT_LAYERS,
  toggleLayer: () => {},
});

export function useMotionSystem() {
  return useContext(MotionContext);
}

const SESSION_PRELOADER_KEY = "utopia27_press_seen";
const SESSION_SOUND_KEY = "utopia27_audio_optin";

/**
 * Clean, zero-delay smooth route dissolve (zero capture delay, zero sticky-breaking transforms).
 */
export function PageTransitionStage({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.78 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { skin } = useSkin();
  const { enableLenis, prefersReducedMotion, isLowEnd, hydrated } =
    useDeviceCapabilities();

  const [preloaderDone, setPreloaderDoneState] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const lenisRef = useRef<Lenis | null>(null);
  const routeArrivedRef = useRef<string>(pathname);
  const lastSoundBeatRef = useRef<number>(0);

  const setPreloaderDone = useCallback((done: boolean) => {
    setPreloaderDoneState(done);
    if (done && typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(SESSION_PRELOADER_KEY, "1");
      } catch {
        // Ignore private browsing storage failures
      }
    }
  }, []);

  useEffect(() => {
    beatClock.configure({
      bpm: skin.motion.beatClock.bpm,
      beatsPerCycle: skin.motion.beatClock.beatsPerCycle,
      accentBeats: skin.motion.beatClock.accentBeats,
      reducedMotion: prefersReducedMotion,
      lowEnd: isLowEnd,
    });

    if (!soundEnabled) return;

    const unsub = beatClock.subscribe((snap) => {
      if (!snap.paused && !snap.degraded && snap.beat !== lastSoundBeatRef.current) {
        lastSoundBeatRef.current = snap.beat;
        audioEngine.triggerBeatTick(snap.isSam, snap.isAccent);
      }
    });

    return () => unsub();
  }, [skin, prefersReducedMotion, isLowEnd, soundEnabled]);

  useEffect(() => {
    if (!hydrated) return;
    if (prefersReducedMotion) {
      setPreloaderDoneState(true);
      audioEngine.disable();
      setSoundEnabled(false);
      return;
    }
    try {
      if (window.sessionStorage.getItem(SESSION_PRELOADER_KEY) === "1") {
        setPreloaderDoneState(true);
      }
    } catch {
      // Ignore
    }
  }, [hydrated, prefersReducedMotion]);

  const enterWithSound = useCallback(async () => {
    if (!prefersReducedMotion) {
      const ok = await audioEngine.enable();
      setSoundEnabled(ok);
      try {
        window.sessionStorage.setItem(SESSION_SOUND_KEY, ok ? "on" : "off");
      } catch {
        // Ignore
      }
    }
  }, [prefersReducedMotion]);

  const enterWithoutSound = useCallback(() => {
    audioEngine.disable();
    setSoundEnabled(false);
    try {
      window.sessionStorage.setItem(SESSION_SOUND_KEY, "off");
    } catch {
      // Ignore
    }
  }, []);

  const toggleSound = useCallback(async () => {
    if (prefersReducedMotion) return;
    if (soundEnabled) {
      enterWithoutSound();
    } else {
      await enterWithSound();
    }
  }, [soundEnabled, prefersReducedMotion, enterWithSound, enterWithoutSound]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-layer-grain", layers.grain ? "on" : "off");
    root.setAttribute("data-layer-idle", layers.idle ? "on" : "off");
    root.setAttribute("data-layer-parallax", layers.parallax ? "on" : "off");
  }, [layers]);

  const toggleLayer = useCallback((key: keyof MotionLayersState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  useEffect(() => {
    if (!enableLenis) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enableLenis]);

  useEffect(() => {
    if (pathname === routeArrivedRef.current) return;
    routeArrivedRef.current = pathname;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      if (!href) return;
      const cleanPath = href.split("#")[0].split("?")[0] || "/";
      if (cleanPath === pathname && !href.includes("?")) return;

      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }

      router.push(href);
    },
    [pathname, router]
  );

  const contextValue = useMemo(
    () => ({
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      isTransitioning: false,
      mistPhase: "idle" as MistPhase,
      layers,
      toggleLayer,
    }),
    [
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      layers,
      toggleLayer,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={contextValue}>{children}</MotionContext.Provider>
    </MotionConfig>
  );
}
