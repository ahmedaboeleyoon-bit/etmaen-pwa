import type { SoundType } from '../types';

class SoothingSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private hapticsEnabled = true;
  private listenerAttached = false;
  private captureHandler: ((event: PointerEvent) => void) | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before user gesture
      });
    }
    return this.ctx;
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled && this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  public setHapticsEnabled(enabled: boolean) {
    this.hapticsEnabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public vibrate(pattern: number | number[]) {
    if (!this.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }

  /**
   * Attaches global pointerdown listener in CAPTURE PHASE so no tap is ever missed
   * even if React handlers stop propagation or immediately unmount the pressed element.
   */
  public initCaptureListener(): () => void {
    if (typeof window === 'undefined') return () => {};
    if (!this.listenerAttached) {
      this.listenerAttached = true;
      this.captureHandler = (event: PointerEvent) => {
        const target = event.target as HTMLElement | null;
        const soundEl = target?.closest?.('[data-sound]') as HTMLElement | null;
        if (!soundEl) return;

        const soundAttr = soundEl.getAttribute('data-sound') as SoundType | null;
        if (soundAttr) {
          // Run haptics independently of sound mute, and only unlock AudioContext when sound is enabled
          this.play(soundAttr);
        }
      };

      window.addEventListener('pointerdown', this.captureHandler, { capture: true, passive: true });
    }
    return () => {
      if (this.captureHandler && typeof window !== 'undefined') {
        window.removeEventListener('pointerdown', this.captureHandler, { capture: true });
        this.captureHandler = null;
        this.listenerAttached = false;
      }
    };
  }

  public play(type: SoundType) {
    // Synchronized gentle haptic feedback alongside soothing audio
    if (type === 'correct') {
      this.vibrate([12, 42, 18]);
    } else if (type === 'wrong') {
      this.vibrate(24);
    } else if (type === 'card-nav' || type === 'term') {
      this.vibrate(10);
    } else {
      this.vibrate(6);
    }

    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (type) {
      case 'dock-today':
        this.playDockChime(ctx, now, 523.25, 1046.5); // C5 pure soothing chime
        break;
      case 'dock-ask':
        this.playDockChime(ctx, now, 587.33, 1174.66); // D5
        break;
      case 'dock-review':
        this.playDockChime(ctx, now, 659.25, 1318.51); // E5
        break;
      case 'dock-settings':
        this.playDockChime(ctx, now, 783.99, 1567.98); // G5
        break;
      case 'card-nav':
        this.playGlassBell880(ctx, now);
        break;
      case 'term':
        this.playWaterDrop(ctx, now);
        break;
      case 'correct':
        this.playPentatonicCorrect(ctx, now);
        break;
      case 'wrong':
        this.playGentleLowWrong(ctx, now);
        break;
      case 'soft-tap':
        this.playSoftTap(ctx, now);
        break;
    }
  }

  /** Distinct pure crystalline tone for each Floating Dock icon */
  private playDockChime(ctx: AudioContext, now: number, freq: number, harmonicFreq: number) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    const gain2 = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(harmonicFreq, now);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.linearRampToValueAtTime(0.095, now + 0.008);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.linearRampToValueAtTime(0.02, now + 0.006);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc1.connect(gain1).connect(ctx.destination);
    osc2.connect(gain2).connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.26);
    osc2.stop(now + 0.16);
  }

  /** Calm 880Hz sine glass bell for Next / Previous card navigation */
  private playGlassBell880(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const gain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);

    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(1760, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.linearRampToValueAtTime(0.014, now + 0.004);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain).connect(ctx.destination);
    shimmer.connect(shimmerGain).connect(ctx.destination);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + 0.38);
    shimmer.stop(now + 0.2);
  }

  /** Pure clear water droplet for tappable medical glossary terms */
  private playWaterDrop(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1260, now + 0.068);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);

    // Subtle secondary surface ripple
    const ripple = ctx.createOscillator();
    const rippleGain = ctx.createGain();
    ripple.type = 'sine';
    ripple.frequency.setValueAtTime(980, now + 0.06);
    ripple.frequency.exponentialRampToValueAtTime(1440, now + 0.115);

    rippleGain.gain.setValueAtTime(0.0001, now + 0.06);
    rippleGain.gain.linearRampToValueAtTime(0.032, now + 0.072);
    rippleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.155);

    ripple.connect(rippleGain).connect(ctx.destination);
    ripple.start(now + 0.06);
    ripple.stop(now + 0.17);
  }

  /** Calm ascending pentatonic chime for correct clinical answer */
  private playPentatonicCorrect(ctx: AudioContext, now: number) {
    const notes = [523.25, 587.33, 659.25, 783.99]; // C5 - D5 - E5 - G5 pentatonic
    notes.forEach((freq, i) => {
      const t = now + i * 0.072;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  /** Soft gentle low tone for incorrect answer (warm and calming, never harsh) */
  private playGentleLowWrong(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(246.94, now); // B3
    osc.frequency.exponentialRampToValueAtTime(185.0, now + 0.24); // F#3 gentle dip

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  private playSoftTap(ctx: AudioContext, now: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }
}

export const soundEngine = new SoothingSoundEngine();
