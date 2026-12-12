"use client";

/**
 * UTOPIA 2K27 — Silent Audio Engine Stub
 * Preserves UI sound-toggle state cleanly while ensuring zero audio or music plays anywhere.
 */

type StringProfile =
  | "plucked-tanpura-fm"
  | "crystalline-bell"
  | "warm-supersaw-pad"
  | "analog-tape-key"
  | "concert-harp";

type PadPreset =
  | "tabla-dhol-membrane"
  | "kinetic-modular-perc"
  | "euphoric-sub-chime"
  | "lofi-break-kit"
  | "timpani-celesta";

class UtopiaAudioEngine {
  private enabled = false;

  async enable(): Promise<boolean> {
    this.enabled = true;
    return true;
  }

  disable() {
    this.enabled = false;
  }

  isEnabled() {
    return this.enabled;
  }

  triggerBeatTick(isSam: boolean, isAccent: boolean) {
    void isSam;
    void isAccent;
  }

  triggerString(freqHz: number, profile?: StringProfile) {
    void freqHz;
    void profile;
  }

  triggerPad(padIndex: number, preset?: PadPreset) {
    void padIndex;
    void preset;
  }
}

export const audioEngine = new UtopiaAudioEngine();
