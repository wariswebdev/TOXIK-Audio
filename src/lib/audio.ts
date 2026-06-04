/**
 * TOXIK Audio Synth Engine
 * Uses Web Audio API to generate custom, high-fidelity synthesizer sounds dynamically.
 * Eliminates need for external files and provides real-time reactive parameter sweeps.
 */

class AudioSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private humModulator: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  
  private isMuted: boolean = true;
  private isInitialized: boolean = false;
  private ambientVolume: number = 0.15;

  constructor() {
    // Audio starts in user-muted mode by default, wait for click to initialize
  }

  public init() {
    if (this.isInitialized) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("Web Audio API not supported in this browser.");
      return;
    }

    try {
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      // Start muted, set volume when user toggle is enabled
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.ambientVolume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      
      this.setupAmbientHum();
      this.isInitialized = true;
      console.log("TOXIK Terminal Audio Synth System Ready.");
    } catch (e) {
      console.error("Failed to initialize Web Audio System:", e);
    }
  }

  private setupAmbientHum() {
    if (!this.ctx || !this.masterGain) return;

    // Create a deep low frequency drone
    this.humOsc = this.ctx.createOscillator();
    this.humOsc.type = 'triangle';
    this.humOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note - deep warm wave

    // Create a light filter for warmth
    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(120, this.ctx.currentTime);
    this.filterNode.Q.setValueAtTime(1.5, this.ctx.currentTime);

    // Create modulation to give it a "pulsing" rhythm
    this.humModulator = this.ctx.createOscillator();
    this.humModulator.type = 'sine';
    this.humModulator.frequency.setValueAtTime(0.5, this.ctx.currentTime); // Slow sweep (0.5Hz)
    
    const modulatorGain = this.ctx.createGain();
    modulatorGain.gain.setValueAtTime(8, this.ctx.currentTime); // Modulate frequency by 8Hz

    this.humGain = this.ctx.createGain();
    this.humGain.gain.setValueAtTime(0.3, this.ctx.currentTime); // Keep drone relatively quiet

    // Connect modulator to oscillator frequency
    this.humModulator.connect(modulatorGain);
    modulatorGain.connect(this.humOsc.frequency);

    // Connect drone path: Osc -> LPF -> Volume Gain -> Master Output
    this.humOsc.connect(this.filterNode);
    this.filterNode.connect(this.humGain);
    this.humGain.connect(this.masterGain);

    // Start oscillators
    this.humOsc.start();
    this.humModulator.start();
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    
    // Ensure initialized
    if (!this.isInitialized && !mute) {
      this.init();
    }

    if (this.ctx && this.masterGain) {
      // Resume context if suspended
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      
      const targetVolume = mute ? 0 : this.ambientVolume;
      this.masterGain.gain.linearRampToValueAtTime(targetVolume, this.ctx.currentTime + 0.15);
    }
  }

  public toggleMute(): boolean {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  public getMutedState(): boolean {
    return this.isMuted;
  }

  /**
   * Play a sharp, metallic cyber-click sound
   */
  public playClick() {
    if (!this.isInitialized || this.isMuted || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();
      
      osc.type = 'sine';
      // Fast sweep down from 1200Hz to 200Hz creates a neat mechanical synthetic click
      osc.frequency.setValueAtTime(1500, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);

      clickGain.gain.setValueAtTime(0.4, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(clickGain);
      clickGain.connect(this.masterGain);
      
      osc.start(now);
      osc.stop(now + 0.09);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Ultra fast, subtler static hover sound
   */
  public playHoverClick() {
    if (!this.isInitialized || this.isMuted || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const hoverGain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(2000, now);
      osc.frequency.setValueAtTime(800, now + 0.015);

      // Lowpass to filter off intense harshness
      const tempFilter = this.ctx.createBiquadFilter();
      tempFilter.type = 'lowpass';
      tempFilter.frequency.setValueAtTime(1200, now);

      hoverGain.gain.setValueAtTime(0.08, now);
      hoverGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      osc.connect(tempFilter);
      tempFilter.connect(hoverGain);
      hoverGain.connect(this.masterGain);
      
      osc.start(now);
      osc.stop(now + 0.03);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Earth-shattering Venom-X "Acid Drop" bass drop sweep
   */
  public triggerBassDrop() {
    if (!this.isInitialized && this.isMuted) {
      // If user has not muted but just needs to listen, auto initialize
      this.init();
    }
    this.setMute(false); // Enable sound for the drop!

    if (!this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;

      // 1. Heavy bass sub sweep
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      
      subOsc.type = 'sine';
      // Heavy drop: starts at 160Hz and ramps exponentially down to 32Hz (sub territory)
      subOsc.frequency.setValueAtTime(160, now);
      subOsc.frequency.exponentialRampToValueAtTime(32, now + 1.8);

      // Bass envelope
      subGain.gain.setValueAtTime(0.01, now);
      subGain.gain.linearRampToValueAtTime(0.85, now + 0.1); // Explosive initial transient
      subGain.gain.exponentialRampToValueAtTime(0.01, now + 1.9); // Deep sustain trail

      // Distort slightly using a wave shaper or triangle blend to make it feel "acidic"
      const sweepOsc = this.ctx.createOscillator();
      const sweepGain = this.ctx.createGain();
      sweepOsc.type = 'triangle';
      sweepOsc.frequency.setValueAtTime(140, now);
      sweepOsc.frequency.exponentialRampToValueAtTime(35, now + 1.6);
      
      const sweepFilter = this.ctx.createBiquadFilter();
      sweepFilter.type = 'lowpass';
      sweepFilter.frequency.setValueAtTime(150, now);
      sweepFilter.frequency.exponentialRampToValueAtTime(50, now + 1.2);
      sweepFilter.Q.setValueAtTime(6.0, now); // Acid filter resonance

      sweepGain.gain.setValueAtTime(0.01, now);
      sweepGain.gain.linearRampToValueAtTime(0.40, now + 0.15);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

      // Connect sub paths
      subOsc.connect(subGain);
      subGain.connect(this.masterGain);

      // Connect sweep paths
      sweepOsc.connect(sweepFilter);
      sweepFilter.connect(sweepGain);
      sweepGain.connect(this.masterGain);

      subOsc.start(now);
      sweepOsc.start(now);

      subOsc.stop(now + 2.0);
      sweepOsc.stop(now + 2.0);

      // Temporarily intensify the ambient hum modulation during the blast
      if (this.humModulator) {
        this.humModulator.frequency.setValueAtTime(15, now); // Chaos vibrations
        this.humModulator.frequency.exponentialRampToValueAtTime(0.5, now + 2.05);
      }
    } catch (e) {
      console.error("Failed to trigger Bass Drop audio effect:", e);
    }
  }

  /**
   * Speed up or slow down hum based on LED status
   */
  public setHumModulation(mode: 'glow' | 'pulse') {
    if (!this.ctx || !this.humModulator) return;
    
    const now = this.ctx.currentTime;
    if (mode === 'pulse') {
      // Pulse mode: Hum sweeps faster and with brighter harmonics
      this.humModulator.frequency.exponentialRampToValueAtTime(2.2, now + 0.5);
      if (this.filterNode) {
        this.filterNode.frequency.exponentialRampToValueAtTime(180, now + 0.5);
      }
    } else {
      // Steady Glow: Calm deep slow hum
      this.humModulator.frequency.exponentialRampToValueAtTime(0.4, now + 0.5);
      if (this.filterNode) {
        this.filterNode.frequency.exponentialRampToValueAtTime(100, now + 0.5);
      }
    }
  }
}

// Export singleton
export const audio = new AudioSynthEngine();
