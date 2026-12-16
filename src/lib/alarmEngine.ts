import { Capacitor, registerPlugin } from '@capacitor/core';

interface EtmaenAlarmNative {
  scheduleDailyAlarm(options: {
    hour: number;
    minute: number;
    title: string;
    body: string;
  }): Promise<{ scheduled: boolean; triggerAtMillis?: number }>;
  cancelAlarm(): Promise<{ cancelled: boolean }>;
  startLoudRing(): Promise<{ ringing: boolean }>;
  stopRinging(): Promise<{ stopped: boolean }>;
  requestPermissions(): Promise<{ granted: boolean }>;
}

const NativeAlarm = registerPlugin<EtmaenAlarmNative>('EtmaenAlarm');

export function isNativeAndroid(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

class LoudAlarmEngine {
  private ctx: AudioContext | null = null;
  private ringInterval: number | null = null;
  private vibeInterval: number | null = null;
  private activeOscillators = new Set<OscillatorNode>();
  private activeMasters = new Set<GainNode>();
  private isRinging = false;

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
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * Plays a high-volume, unmistakable repeating alarm clock tone via Web Audio API
   * (independent of gentle UI tap-sound mute state) + strong rhythmic vibration.
   */
  public startLoudWebRing() {
    if (this.isRinging) return;
    this.isRinging = true;

    const playAlarmBurst = () => {
      if (!this.isRinging) return;
      const ctx = this.ensureContext();
      // Never stack oscillators on a suspended context (avoids audio bomb on resume)
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;

      // Compressor boosts perceived loudness cleanly without harsh clipping
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, now);
      compressor.knee.setValueAtTime(12, now);
      compressor.ratio.setValueAtTime(6, now);
      compressor.attack.setValueAtTime(0.003, now);
      compressor.release.setValueAtTime(0.15, now);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.92, now);
      compressor.connect(master).connect(ctx.destination);
      this.activeMasters.add(master);

      // 3 crisp high-clarity rising alarm pulses (A5 -> C#6 -> E6)
      const pulses = [
        { offset: 0.0, f1: 880, f2: 1760 },
        { offset: 0.17, f1: 1108.73, f2: 2217.46 },
        { offset: 0.34, f1: 1318.51, f2: 2637.02 },
      ];

      for (const p of pulses) {
        const t = now + p.offset;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const g = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(p.f1, t);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(p.f2, t);

        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.85, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);

        osc1.connect(g);
        osc2.connect(g);
        g.connect(compressor);

        this.activeOscillators.add(osc1);
        this.activeOscillators.add(osc2);
        osc1.onended = () => {
          this.activeOscillators.delete(osc1);
        };
        osc2.onended = () => {
          this.activeOscillators.delete(osc2);
          if (this.activeOscillators.size === 0) {
            this.activeMasters.delete(master);
          }
        };

        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + 0.26);
        osc2.stop(t + 0.26);
      }
    };

    playAlarmBurst();
    this.ringInterval = window.setInterval(playAlarmBurst, 950);

    const pulseVibration = () => {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate([500, 180, 500, 180, 650]);
        } catch {
          // Ignore on unsupported devices
        }
      }
    };
    pulseVibration();
    this.vibeInterval = window.setInterval(pulseVibration, 2200);
  }

  public async startLoudAlarm(alsoRingNative = true) {
    if (this.isRinging) return;
    if (alsoRingNative && isNativeAndroid()) {
      try {
        this.isRinging = true;
        await NativeAlarm.startLoudRing();
        return;
      } catch {
        this.isRinging = false;
        // Fallback to loud Web Audio if native call fails
      }
    }
    this.startLoudWebRing();
  }

  public async stopLoudAlarm() {
    this.isRinging = false;
    if (this.ringInterval !== null) {
      window.clearInterval(this.ringInterval);
      this.ringInterval = null;
    }
    if (this.vibeInterval !== null) {
      window.clearInterval(this.vibeInterval);
      this.vibeInterval = null;
    }
    for (const osc of this.activeOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillators
      }
    }
    this.activeOscillators.clear();
    for (const master of this.activeMasters) {
      try {
        master.disconnect();
      } catch {
        // Ignore
      }
    }
    this.activeMasters.clear();
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(0);
      } catch {
        // Ignore
      }
    }
    if (isNativeAndroid()) {
      try {
        await NativeAlarm.stopRinging();
      } catch {
        // Ignore
      }
    }
  }

  public async scheduleDailyAlarm(
    timeHHMM: string
  ): Promise<{ ok: boolean; mode: 'native' | 'web'; message: string }> {
    const match = /^(\d{1,2}):(\d{2})$/.exec((timeHHMM || '').trim());
    const hour = match ? Number(match[1]) : Number.NaN;
    const minute = match ? Number(match[2]) : Number.NaN;
    if (
      !Number.isInteger(hour) ||
      !Number.isInteger(minute) ||
      hour < 0 ||
      hour > 23 ||
      minute < 0 ||
      minute > 59
    ) {
      return { ok: false, mode: 'web', message: 'صيغة الوقت غير صحيحة.' };
    }

    if (isNativeAndroid()) {
      try {
        await NativeAlarm.requestPermissions();
        await NativeAlarm.scheduleDailyAlarm({
          hour,
          minute,
          title: 'حان وقت جرعة اطمئن ⏰',
          body: 'ليطمئن قلبك — 10 دقايق تفرق معاك في الاستقبال',
        });
        return {
          ok: true,
          mode: 'native',
          message: `تم ضبط منبه الأندرويد الفعلي بصوت عالٍ يومياً الساعة ${timeHHMM} (يعمل حتى لو التطبيق مقفول).`,
        };
      } catch {
        return {
          ok: true,
          mode: 'web',
          message: `تم تفعيل المنبه داخل التطبيق يومياً الساعة ${timeHHMM}.`,
        };
      }
    }

    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }

    return {
      ok: true,
      mode: 'web',
      message: `تم تفعيل المنبه بصوت عالٍ الساعة ${timeHHMM} (وفي نسخة Android APK يعمل بالخلفية حتى والشاشة مقفولة).`,
    };
  }

  public async cancelDailyAlarm() {
    await this.stopLoudAlarm();
    if (isNativeAndroid()) {
      try {
        await NativeAlarm.cancelAlarm();
      } catch {
        // Ignore
      }
    }
  }
}

export const alarmEngine = new LoudAlarmEngine();
