"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export const UTOPIA_AUDIO_SRC = "/audio/utopia-theme.mp3";
export const START_MUSIC_EVENT = "utopia:start-music";

const DEFAULT_VOLUME = 0.6;

export function triggerSiteMusicStart() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(START_MUSIC_EVENT));
  }
}

function clampVolume(value: number) {
  return Math.max(0, Math.min(1, Math.round(value * 100) / 100));
}

export function SoundController() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);

  const volumeRef = useRef<number>(DEFAULT_VOLUME);
  const userMutedRef = useRef<boolean>(false);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    if (userMutedRef.current || volumeRef.current <= 0) {
      return false;
    }

    audio.muted = false;
    audio.volume = volumeRef.current;

    if (!audio.paused) return true;

    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volumeRef.current;
    audio.muted = false;
    void attemptPlay();

    const onStartEvent = () => {
      if (!userMutedRef.current && volumeRef.current > 0) {
        void attemptPlay();
      }
    };

    const onUserGesture = () => {
      if (userMutedRef.current || volumeRef.current <= 0) return;
      if (audio.paused) {
        void attemptPlay();
      }
    };

    window.addEventListener(START_MUSIC_EVENT, onStartEvent);
    window.addEventListener("pointerdown", onUserGesture, { capture: true, passive: true });
    window.addEventListener("touchend", onUserGesture, { capture: true, passive: true });
    window.addEventListener("keydown", onUserGesture, { capture: true, passive: true });

    return () => {
      window.removeEventListener(START_MUSIC_EVENT, onStartEvent);
      window.removeEventListener("pointerdown", onUserGesture, true);
      window.removeEventListener("touchend", onUserGesture, true);
      window.removeEventListener("keydown", onUserGesture, true);
    };
  }, [attemptPlay]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [isOpen]);

  const applyVolume = (nextVolume: number) => {
    const clamped = clampVolume(nextVolume);
    const audio = audioRef.current;

    volumeRef.current = clamped;
    setVolume(clamped);

    if (clamped > 0) {
      userMutedRef.current = false;
      if (audio) {
        audio.muted = false;
        audio.volume = clamped;
        if (audio.paused) {
          void attemptPlay();
        }
      }
    } else {
      userMutedRef.current = true;
      if (audio) {
        audio.volume = 0;
        audio.muted = true;
        audio.pause();
      }
    }
  };

  const handleSpeakerButtonClick = () => {
    if (!userMutedRef.current && volumeRef.current > 0) {
      void attemptPlay();
    }
    setIsOpen((prev) => !prev);
  };

  const volumePercent = Math.round(volume * 100);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Website sound volume control"
      className="fixed bottom-5 right-5 z-[110] flex max-w-[calc(100vw-2rem)] flex-row items-center justify-end sm:bottom-6 sm:right-6"
    >
      <audio ref={audioRef} src={UTOPIA_AUDIO_SRC} loop preload="auto" playsInline aria-hidden="true" />

      {isOpen ? (
        <div className="flex flex-row items-center gap-3 rounded-full border-2 border-[#f5b841] bg-[#18110f]/95 py-1.5 pl-4 pr-1.5 text-[#fcf6ea] shadow-[0_16px_40px_rgba(24,17,15,0.48)] backdrop-blur-md">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={volumePercent}
            onChange={(e) => applyVolume(Number(e.target.value) / 100)}
            aria-label="Volume slider"
            style={{
              background: `linear-gradient(to right, #f5b841 ${volumePercent}%, rgba(252, 246, 234, 0.28) ${volumePercent}%)`,
            }}
            className="utopia-volume-slider w-32 touch-none sm:w-44"
          />

          <span className="min-w-[2.5rem] text-right font-mono text-xs font-bold text-[#f5b841] tabular-nums-strict">
            {volumePercent}%
          </span>

          <button
            type="button"
            onClick={handleSpeakerButtonClick}
            aria-label="Close volume slider"
            title="Close volume slider"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f5b841] text-[#18110f] shadow-sm transition-colors hover:bg-[#fcf6ea]"
          >
            {volume <= 0 ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSpeakerButtonClick}
          aria-label="Open volume control"
          aria-expanded={false}
          title="Sound volume"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f5b841] bg-[#18110f] text-[#f5b841] shadow-[0_12px_32px_rgba(24,17,15,0.44)] transition-transform hover:scale-105 hover:bg-[#241915]"
        >
          {volume <= 0 ? (
            <VolumeX className="h-5 w-5 text-[#fcf6ea]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-5 w-5 text-[#f5b841]" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
