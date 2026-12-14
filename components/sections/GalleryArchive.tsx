"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ChangeEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  ImagePlus,
  Move,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { GALLERY_CLUSTERS, GalleryCategory, GalleryCluster } from "@/data/gallery";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "utopia2k27_uploaded_gallery_v1";

interface UploadedFrame {
  src: string;
  label: string;
  category: GalleryCategory;
}

function resizePhotoToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 1100;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Could not decode image"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

const CurvedSpatialGallery = dynamic(
  () =>
    import("@/components/webgl/CurvedSpatialGallery").then(
      (mod) => mod.CurvedSpatialGallery
    ),
  { ssr: false }
);

export function GalleryArchive() {
  const [hoveredCluster, setHoveredCluster] = useState<GalleryCluster | null>(null);
  const [zoomedCluster, setZoomedCluster] = useState<GalleryCluster | null>(null);
  const [activeModalCluster, setActiveModalCluster] = useState<GalleryCluster | null>(null);
  const [singleFrame, setSingleFrame] = useState<{
    cluster: GalleryCluster;
    frameIdx: number;
  } | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadCategory, setUploadCategory] = useState<GalleryCategory>("Stage");
  const [uploadBusy, setUploadBusy] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [uploadedFrames, setUploadedFrames] = useState<UploadedFrame[]>([]);

  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const cycleGroupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clusterItemRefs = useRef<Record<string, HTMLElement | null>>({});
  const suppressWrapUntilRef = useRef<number>(0);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UploadedFrame[];
        if (Array.isArray(parsed)) setUploadedFrames(parsed);
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  const persistUploads = (next: UploadedFrame[]) => {
    setUploadedFrames(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setUploadStatus("Browser storage is full — remove older photos or upload fewer files.");
    }
  };

  const handlePhotoFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadBusy(true);
    setUploadStatus(null);
    try {
      const processed: UploadedFrame[] = [];
      for (const file of Array.from(files).slice(0, 6)) {
        const dataUrl = await resizePhotoToDataUrl(file);
        processed.push({
          src: dataUrl,
          label: file.name.replace(/\.[^.]+$/, "").slice(0, 40) || "Festival Photo",
          category: uploadCategory,
        });
      }
      const combined = [...processed, ...uploadedFrames].slice(0, 12);
      persistUploads(combined);
      setUploadStatus(`Added ${processed.length} photo(s) live to your Gallery Preview.`);
    } catch {
      setUploadStatus("Could not process one or more files. Please choose valid images.");
    } finally {
      setUploadBusy(false);
      e.target.value = "";
    }
  };

  const clusters = useMemo<GalleryCluster[]>(() => {
    if (uploadedFrames.length === 0) return GALLERY_CLUSTERS;
    const padded: UploadedFrame[] = [...uploadedFrames];
    while (padded.length < 6) {
      padded.push(uploadedFrames[padded.length % uploadedFrames.length]);
    }
    const uploadCluster: GalleryCluster = {
      id: "cl-uploads",
      title: "Uploaded Festival Moments",
      year: "2026",
      category: uploadedFrames[0].category,
      tags: ["LOCAL UPLOAD", "PREVIEW", "UTOPIA 2K27"],
      summary: "Photos uploaded directly via Website Photo Upload.",
      frames: padded.slice(0, 6).map((f) => ({ src: f.src, label: f.label })),
    };
    return [uploadCluster, ...GALLERY_CLUSTERS];
  }, [uploadedFrames]);
  const cycleCount = 3;
  const centerCycle = Math.floor(cycleCount / 2);

  const useDesktopCanvas = isDesktopPointer && enableWebGL && !prefersReducedMotion;

  // Bind tall sticky scroll runway on desktop so scrolling glides gently across the dome
  useEffect(() => {
    if (!useDesktopCanvas) return;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / total;
      scrollProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [useDesktopCanvas]);

  const closeZoomedModal = useCallback(() => {
    setSingleFrame(null);
    setZoomedCluster(null);
    setActiveModalCluster(null);
  }, []);

  const currentModalCluster = activeModalCluster ?? zoomedCluster;

  const stepCluster = useCallback(
    (dir: -1 | 1) => {
      if (!currentModalCluster || clusters.length === 0) return;
      const rootEl = modalScrollRef.current;
      if (!rootEl) return;

      const focusY = rootEl.scrollTop + rootEl.clientHeight * 0.45;
      const orderedEls: { el: HTMLElement; cluster: GalleryCluster }[] = [];
      for (let cycleIdx = 0; cycleIdx < cycleCount; cycleIdx += 1) {
        for (const c of clusters) {
          const el = clusterItemRefs.current[`${cycleIdx}-${c.id}`];
          if (el) orderedEls.push({ el, cluster: c });
        }
      }
      if (orderedEls.length === 0) return;

      let bestIdx = 0;
      let bestDist = Infinity;
      orderedEls.forEach(({ el }, i) => {
        const center = el.offsetTop + el.offsetHeight * 0.5;
        const d = Math.abs(center - focusY);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });

      const targetIdx = Math.max(0, Math.min(orderedEls.length - 1, bestIdx + dir));
      const targetItem = orderedEls[targetIdx];
      suppressWrapUntilRef.current = performance.now() + 550;
      setSingleFrame(null);
      setActiveModalCluster(targetItem.cluster);
      rootEl.scrollTo({
        top: Math.max(0, targetItem.el.offsetTop - 92),
        behavior: "smooth",
      });
    },
    [currentModalCluster, clusters, cycleCount]
  );

  // Align scrolled showcase position BEFORE first paint so opening is one seamless motion
  useLayoutEffect(() => {
    if (!zoomedCluster) return;
    const rootEl = modalScrollRef.current;
    const target = clusterItemRefs.current[`${centerCycle}-${zoomedCluster.id}`];
    if (rootEl && target) {
      rootEl.scrollTop = Math.max(0, target.offsetTop - 92);
    }
  }, [zoomedCluster, centerCycle]);

  // Infinite vertical wrapping inside zoomed archive
  useEffect(() => {
    if (!zoomedCluster) return;

    setActiveModalCluster(zoomedCluster);
    const prevHtml = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const rootEl = modalScrollRef.current;
    let scrollRaf = 0;

    const syncActiveClusterFromScroll = () => {
      if (!rootEl) return;
      const focusY = rootEl.scrollTop + rootEl.clientHeight * 0.45;
      let closestCluster: GalleryCluster | null = null;
      let closestDist = Infinity;

      for (let cycleIdx = 0; cycleIdx < cycleCount; cycleIdx += 1) {
        for (const cluster of clusters) {
          const el = clusterItemRefs.current[`${cycleIdx}-${cluster.id}`];
          if (!el) continue;
          const center = el.offsetTop + el.offsetHeight * 0.5;
          const dist = Math.abs(center - focusY);
          if (dist < closestDist) {
            closestDist = dist;
            closestCluster = cluster;
          }
        }
      }

      if (closestCluster) {
        setActiveModalCluster((prev) =>
          prev?.id === closestCluster?.id ? prev : closestCluster
        );
      }
    };

    const onModalScroll = () => {
      if (!rootEl) return;

      const c0 = cycleGroupRefs.current[0];
      const c1 = cycleGroupRefs.current[1];
      const centerGroup = cycleGroupRefs.current[centerCycle];

      if (
        c0 &&
        c1 &&
        centerGroup &&
        performance.now() > suppressWrapUntilRef.current
      ) {
        const cycleHeight = c1.offsetTop - c0.offsetTop;
        if (cycleHeight > 0) {
          const centerStart = centerGroup.offsetTop;
          if (rootEl.scrollTop < centerStart - cycleHeight * 0.45) {
            rootEl.scrollTop += cycleHeight;
          } else if (rootEl.scrollTop > centerStart + cycleHeight * 1.45) {
            rootEl.scrollTop -= cycleHeight;
          }
        }
      }

      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          syncActiveClusterFromScroll();
        });
      }
    };

    rootEl?.addEventListener("scroll", onModalScroll, { passive: true });

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      rootEl?.removeEventListener("scroll", onModalScroll);
      document.documentElement.style.overflow = prevHtml;
    };
  }, [zoomedCluster, clusters, cycleCount, centerCycle]);

  // Keyboard navigation
  useEffect(() => {
    if (!zoomedCluster) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (singleFrame !== null) setSingleFrame(null);
        else closeZoomedModal();
      } else if (e.key === "ArrowLeft" && singleFrame === null) {
        stepCluster(-1);
      } else if (e.key === "ArrowRight" && singleFrame === null) {
        stepCluster(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedCluster, singleFrame, closeZoomedModal, stepCluster]);

  const activeIndex = currentModalCluster
    ? Math.max(
        0,
        clusters.findIndex((c) => c.id === currentModalCluster.id)
      )
    : 0;

  return (
    <div className="bg-[#07080d] text-[#fcf6ea]">
      <RouteIntro
        variant="iris-portal"
        chapterCode="05"
        label="Spatial Grid Archive"
      />

      {/* ================================================================= */}
      {/* DESKTOP: 520vh STICKY TRACK + CURVED OMNIDIRECTIONAL SPATIAL STAGE */}
      {/* ================================================================= */}
      {useDesktopCanvas ? (
        <div
          ref={trackRef}
          aria-label="Interactive Curved 3D Exhibition Grid"
          className="relative h-[520vh] w-full bg-[#07080d]"
        >
          <section className="sticky top-0 h-screen w-full overflow-hidden bg-[#07080d]">
            <CurvedSpatialGallery
              clusters={clusters}
              scrollProgressRef={scrollProgressRef}
              onHoverCluster={setHoveredCluster}
              onSelectCluster={(c) => {
                setZoomedCluster(c);
                setActiveModalCluster(c);
                setSingleFrame(null);
              }}
              isOpen={Boolean(zoomedCluster)}
            />

            {/* Bottom Hover Cluster Indicator + Upload Button */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-wrap items-center justify-center gap-3 px-4 transition-opacity duration-300",
                zoomedCluster ? "opacity-0" : "opacity-100"
              )}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#fcf6ea]/20 bg-[#0b0e17]/88 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                <Move className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                {hoveredCluster ? (
                  <span>
                    {hoveredCluster.category} · {hoveredCluster.year} ·{" "}
                    <strong className="text-highlight">{hoveredCluster.title}</strong> · Click To Open
                  </span>
                ) : (
                  <span>
                    Archive Live · Drag Or Scroll Slowly · Click Any Grid
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setUploadModalOpen(true)}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FAF1E8] shadow-[0_12px_30px_rgba(228,61,37,0.35)] transition-colors hover:bg-highlight hover:text-[#161110]"
              >
                <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                Upload Photos
              </button>
            </div>
          </section>
        </div>
      ) : (
        /* ================================================================= */
        /* MOBILE / REDUCED-MOTION TOUCH CLUSTER GALLERY                     */
        /* ================================================================= */
        <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-32 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#fcf6ea]/15 pb-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
                Spatial Archive · {clusters.length} Clusters
              </span>
              <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em]">
                Past Editions Grid.
              </h1>
              <p className="mt-2 text-sm text-[#fcf6ea]/75">
                Tap any multi-frame grid to open smoothly into the infinite showcase.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FAF1E8] transition-colors hover:bg-highlight hover:text-[#161110]"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Photos
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {clusters.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setZoomedCluster(cluster);
                  setActiveModalCluster(cluster);
                  setSingleFrame(null);
                }}
                className="group overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#0c0f18] p-3 text-left transition-transform active:scale-[0.99]"
              >
                <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-2xl">
                  {cluster.frames.map((frame, i) => (
                    <div key={i} className="relative aspect-[4/3] w-full overflow-hidden bg-[#141824]">
                      <Image
                        src={frame.src}
                        alt={frame.label}
                        fill
                        unoptimized={frame.src.startsWith("data:")}
                        sizes="30vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                      {cluster.category} · {cluster.year}
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-[#fcf6ea]">
                      {cluster.title}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#fcf6ea]/20 p-2 text-[#fcf6ea]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* FULLSCREEN INFINITELY SCROLLABLE PURE PHOTO GRID (SINGLE MOTION)  */}
      {/* ================================================================= */}
      <AnimatePresence>
        {zoomedCluster && currentModalCluster && (
          <motion.div
            ref={modalScrollRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${currentModalCluster.title} Zoomed Showcase`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              useDesktopCanvas
                ? { delay: 0.16, duration: 0.36, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="fixed inset-0 z-[58] overflow-y-auto bg-[#07080d] pt-[6.75rem] text-[#fcf6ea] lg:pt-[var(--nav-height)]"
          >
            {/* Minimal Sticky Controls Below Always-Visible Navbar */}
            <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/10 bg-[#07080d]/90 px-4 py-3 backdrop-blur-xl sm:px-8">
              <button
                type="button"
                onClick={closeZoomedModal}
                className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-2 text-xs font-semibold text-[#fcf6ea] transition-colors hover:bg-[#fcf6ea] hover:text-[#07080d]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Return To Spatial Grid
              </button>

              <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-highlight sm:flex">
                <span className="text-[#fcf6ea]/55 tabular-nums-strict">
                  0{activeIndex + 1} / 0{clusters.length}
                </span>
                <span>·</span>
                <span>{currentModalCluster.category}</span>
                <span>·</span>
                <span>{currentModalCluster.year}</span>
                <span>·</span>
                <span className="text-[#fcf6ea]">{currentModalCluster.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCluster(-1)}
                  aria-label="Previous gallery cluster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07080d]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCluster(1)}
                  aria-label="Next gallery cluster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07080d]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeZoomedModal}
                  aria-label="Close zoomed showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[#fcf6ea] hover:bg-highlight hover:text-[#07080d]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Infinite Vertical Loop of Pure 3x2 Photo Grids Divided Only by Clean Dark Space */}
            <div className="mx-auto max-w-[1440px] px-3 pt-10 sm:px-6 sm:pt-16">
              {Array.from({ length: cycleCount }).map((_, cycleIdx) => (
                <div
                  key={cycleIdx}
                  ref={(el) => {
                    cycleGroupRefs.current[cycleIdx] = el;
                  }}
                  className="flex flex-col gap-32 pb-32 sm:gap-44 sm:pb-44"
                >
                  {clusters.map((cluster) => {
                    const itemKey = `${cycleIdx}-${cluster.id}`;
                    return (
                      <section
                        key={itemKey}
                        ref={(el) => {
                          clusterItemRefs.current[itemKey] = el;
                        }}
                        aria-label={cluster.title}
                        className="relative"
                      >
                        <div className="relative grid gap-2 sm:gap-3 md:grid-cols-3">
                          {cluster.frames.map((frame, fIdx) => (
                            <button
                              key={fIdx}
                              type="button"
                              onClick={() => setSingleFrame({ cluster, frameIdx: fIdx })}
                              data-cursor="view"
                              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#10131e] text-left"
                            >
                              <Image
                                src={frame.src}
                                alt={frame.label}
                                fill
                                unoptimized={frame.src.startsWith("data:")}
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                0{fIdx + 1} · {frame.label}
                              </span>
                            </button>
                          ))}

                          {/* Subtle Floating Intersection Tag Pill */}
                          <div className="pointer-events-none hidden md:flex md:absolute md:left-1/2 md:top-1/2 md:z-20 md:-translate-x-1/2 md:-translate-y-1/2">
                            <span className="rounded-full border border-[#fcf6ea]/25 bg-[#090b12]/90 px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                              + {cluster.tags.join("  •  ")} +
                            </span>
                          </div>
                        </div>
                      </section>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Optional Level-3 Single Photo Zoom */}
            {singleFrame && singleFrame.cluster.frames[singleFrame.frameIdx] && (
              <div
                onClick={() => setSingleFrame(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#07080d]/95 p-4 backdrop-blur-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSingleFrame(null)}
                  aria-label="Close single frame"
                  className="absolute right-6 top-6 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 p-2.5 text-[#fcf6ea]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl border border-[#fcf6ea]/15"
                >
                  <Image
                    src={singleFrame.cluster.frames[singleFrame.frameIdx].src}
                    alt={singleFrame.cluster.frames[singleFrame.frameIdx].label}
                    fill
                    unoptimized={singleFrame.cluster.frames[singleFrame.frameIdx].src.startsWith("data:")}
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Website Photo Upload Modal */}
      <AnimatePresence>
        {uploadModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Website Photo Upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-[#07080d]/85 p-4 backdrop-blur-xl"
            onClick={() => setUploadModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-[#fcf6ea]/20 bg-[#121010] p-6 text-[#FAF1E8] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#fcf6ea]/15 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                    Gallery Tooling
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold">
                    Website Photo Upload
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setUploadModalOpen(false)}
                  aria-label="Close photo upload dialog"
                  className="rounded-full border border-[#fcf6ea]/20 p-2 text-[#fcf6ea]/80 hover:border-highlight hover:text-highlight"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/70">
                    Category Tag
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["Stage", "Dance", "Music", "Crowd", "Backstage"] as GalleryCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setUploadCategory(cat)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                          uploadCategory === cat
                            ? "bg-accent text-[#FAF1E8]"
                            : "border border-[#fcf6ea]/20 text-[#fcf6ea]/75 hover:border-[#fcf6ea]/50"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#fcf6ea]/25 bg-[#1a1615] p-8 text-center transition-colors hover:border-highlight">
                  <Upload className="h-6 w-6 text-highlight" aria-hidden="true" />
                  <span className="text-sm font-semibold">
                    {uploadBusy ? "Processing photos..." : "Select photos to add to Gallery Preview"}
                  </span>
                  <span className="text-xs text-[#fcf6ea]/60">
                    JPG, PNG, WebP or SVG · Stored locally in browser &amp; added to Grid
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadBusy}
                    onChange={(e) => void handlePhotoFiles(e)}
                    className="sr-only"
                  />
                </label>

                {uploadStatus && (
                  <p className="rounded-xl border border-highlight/30 bg-highlight/10 px-4 py-2.5 text-xs text-highlight">
                    {uploadStatus}
                  </p>
                )}

                {uploadedFrames.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#fcf6ea]/75">
                      <span>Uploaded in this browser ({uploadedFrames.length}/12)</span>
                      <button
                        type="button"
                        onClick={() => persistUploads([])}
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Clear All
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {uploadedFrames.map((uf, idx) => (
                        <div key={idx} className="relative aspect-square overflow-hidden rounded-lg border border-[#fcf6ea]/15">
                          <Image
                            src={uf.src}
                            alt={uf.label}
                            fill
                            unoptimized
                            sizes="100px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="border-t border-[#fcf6ea]/10 pt-3 text-[11px] leading-relaxed text-[#fcf6ea]/60">
                  Note for Organizers: For permanent site-wide publishing across all visitors on Vercel, drop compressed photos into{" "}
                  <code className="rounded bg-[#fcf6ea]/10 px-1 py-0.5 text-[#FAF1E8]">public/gallery/</code>{" "}
                  and register them in <code className="rounded bg-[#fcf6ea]/10 px-1 py-0.5 text-[#FAF1E8]">data/gallery.ts</code>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Footer Sponsor Strip anchored cleanly below non-desktop view */}
      {!useDesktopCanvas && <SponsorBanner />}
    </div>
  );
}
