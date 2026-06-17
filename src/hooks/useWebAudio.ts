'use client';

import { useCallback, useRef, useState, useEffect } from 'react';

// Background music notes (subtle cyberpunk retro ambient progression)
const BASS_NOTES = [55, 55, 65.4, 65.4, 49, 49, 43.65, 43.65]; // A1, C2, G1, F1
const MELODY_NOTES = [
  220, 220, 261.63, 329.63, 196.00, 293.66, 349.23, 261.63,
  220, 329.63, 261.63, 392.00, 196.00, 293.66, 349.23, 440.00
];

export function useWebAudio() {
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Refs for tracking active sound nodes
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscMotorRef = useRef<OscillatorNode | null>(null);
  const motorGainRef = useRef<GainNode | null>(null);

  // Background music scheduler refs
  const isPlayingMusicRef = useRef(false);
  const nextNoteTimeRef = useRef(0);
  const currentStepRef = useRef(0);

  // Initialize nodes (upon user interaction)
  const initAudio = useCallback(() => {
    if (audioCtxRef.current) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Master Gain Node
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Lowpass filter for deep analog sound warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);
    filterRef.current = filter;
    filter.connect(masterGain);

    // Oscillator 1 - Deep bass note (A1 = 55Hz)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55, ctx.currentTime);
    
    const osc1Gain = ctx.createGain();
    osc1Gain.gain.setValueAtTime(0.35, ctx.currentTime);
    
    osc1.connect(osc1Gain);
    osc1Gain.connect(filter);
    osc1.start();
    osc1Ref.current = osc1;

    // Oscillator 2 - Warm chord helper (E2 = 82.4Hz)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(82.4, ctx.currentTime);
    
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.45, ctx.currentTime);
    
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    osc2.start();
    osc2Ref.current = osc2;

    // LFO to modulate the lowpass cutoff slowly (0.03Hz)
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.03, ctx.currentTime);
    
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(45, ctx.currentTime); // modulation range
    
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    lfoRef.current = lfo;

    // Motor sound oscillator (Low-frequency electric scooter hum)
    const motorOsc = ctx.createOscillator();
    motorOsc.type = 'sawtooth';
    motorOsc.frequency.setValueAtTime(45, ctx.currentTime);
    
    const motorFilter = ctx.createBiquadFilter();
    motorFilter.type = 'lowpass';
    motorFilter.frequency.setValueAtTime(100, ctx.currentTime);
    motorFilter.Q.setValueAtTime(1, ctx.currentTime);
    
    const motorGain = ctx.createGain();
    motorGain.gain.setValueAtTime(0, ctx.currentTime);
    
    motorOsc.connect(motorFilter);
    motorFilter.connect(motorGain);
    motorGain.connect(masterGain);
    
    motorOsc.start();
    oscMotorRef.current = motorOsc;
    motorGainRef.current = motorGain;
  }, []);

  // Play engine starting cranking and ignition roar sequence
  const playEngineStart = useCallback(() => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const now = ctx.currentTime;
    
    // Starters / Cranking: 4 quick pulses of low frequency sawtooth
    for (let i = 0; i < 4; i++) {
      const startTime = now + i * 0.15;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(60 + Math.random() * 15, startTime);
      osc.frequency.exponentialRampToValueAtTime(30, startTime + 0.12);
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, startTime);
      
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.18, startTime + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.12);
      
      osc.start(startTime);
      osc.stop(startTime + 0.15);
    }
    
    // Ignition Roar / Rev!
    const roarTime = now + 4 * 0.15;
    const oscRoar = ctx.createOscillator();
    const gainRoar = ctx.createGain();
    const filterRoar = ctx.createBiquadFilter();
    
    oscRoar.type = 'sawtooth';
    oscRoar.frequency.setValueAtTime(45, roarTime);
    oscRoar.frequency.exponentialRampToValueAtTime(220, roarTime + 0.2);
    oscRoar.frequency.exponentialRampToValueAtTime(55, roarTime + 1.2);
    
    filterRoar.type = 'lowpass';
    filterRoar.frequency.setValueAtTime(180, roarTime);
    filterRoar.frequency.exponentialRampToValueAtTime(700, roarTime + 0.2);
    filterRoar.frequency.exponentialRampToValueAtTime(140, roarTime + 1.2);
    
    oscRoar.connect(filterRoar);
    filterRoar.connect(gainRoar);
    gainRoar.connect(ctx.destination);
    
    gainRoar.gain.setValueAtTime(0, roarTime);
    gainRoar.gain.linearRampToValueAtTime(0.25, roarTime + 0.06);
    gainRoar.gain.exponentialRampToValueAtTime(0.001, roarTime + 1.4);
    
    oscRoar.start(roarTime);
    oscRoar.stop(roarTime + 1.4);
  }, []);

  // Ambient sequencer scheduler for background music
  const scheduler = useCallback(() => {
    if (!audioCtxRef.current || isMuted || !isPlayingMusicRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    
    while (nextNoteTimeRef.current < ctx.currentTime + 0.1) {
      const time = nextNoteTimeRef.current;
      const step = currentStepRef.current;
      
      // 1. Play Bass Note (every 2 steps)
      if (step % 2 === 0) {
        const bassIndex = Math.floor(step / 2) % BASS_NOTES.length;
        const freq = BASS_NOTES[bassIndex];
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(160, time);
        
        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(masterGainRef.current);
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.18, time + 0.04);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.35);
        
        osc.start(time);
        osc.stop(time + 0.38);
      }
      
      // 2. Play subtle cyber melody note (with rhythm pattern)
      const melodyIndex = step % MELODY_NOTES.length;
      const rhythmPattern = [true, false, true, true, false, true, false, true];
      if (rhythmPattern[step % 8]) {
        const freq = MELODY_NOTES[melodyIndex];
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, time);
        
        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(masterGainRef.current);
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.03, time + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
        
        osc.start(time);
        osc.stop(time + 0.18);
      }

      // 3. Play a subtle high-hat click (off-beat)
      if (step % 4 === 2) {
        const bufferSize = ctx.sampleRate * 0.02;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(7000, time);
        
        const gainNode = ctx.createGain();
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(masterGainRef.current);
        
        gainNode.gain.setValueAtTime(0.012, time);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.02);
        
        noise.start(time);
        noise.stop(time + 0.02);
      }
      
      // Advance to next 8th note (200ms)
      nextNoteTimeRef.current += 0.200;
      currentStepRef.current = (currentStepRef.current + 1) % 16;
    }
  }, [isMuted]);

  // Run the background music scheduling loop
  useEffect(() => {
    if (isMuted) return;
    
    const interval = setInterval(scheduler, 35);
    return () => clearInterval(interval);
  }, [scheduler, isMuted]);

  // Fade-in ambient pad drone and initiate engine start + bg music
  const playDrone = useCallback(() => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const ctx = audioCtxRef.current;
    
    // Play starting engine cranking and roar sound
    playEngineStart();

    masterGainRef.current.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2.5);
    setIsMuted(false);

    // Schedule background music to start after the engine roar finishes (1.2s delay)
    isPlayingMusicRef.current = true;
    nextNoteTimeRef.current = ctx.currentTime + 1.2;
    currentStepRef.current = 0;
  }, [playEngineStart]);

  // UI Button click sound effect (quick envelope decay)
  const playClick = useCallback(() => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.08);
    
    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }, [isMuted]);

  // Hover tick feedback
  const playHover = useCallback(() => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, ctx.currentTime);
    osc.frequency.setValueAtTime(800, ctx.currentTime + 0.015);
    
    gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.02);
  }, [isMuted]);

  // Transition scroll glide sound
  const playSweep = useCallback(() => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(420, ctx.currentTime + 0.35);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.12);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  }, [isMuted]);

  // Master volume control toggling
  const toggleMute = useCallback(() => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    
    if (isMuted) {
      masterGainRef.current.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.3);
      setIsMuted(false);
      isPlayingMusicRef.current = true;
      nextNoteTimeRef.current = ctx.currentTime + 0.05;
    } else {
      masterGainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      setIsMuted(true);
      isPlayingMusicRef.current = false;
    }
  }, [isMuted]);

  // Vehicle electric motor sound speed modulator
  const setMotorSpeed = useCallback((speed: number) => {
    if (!audioCtxRef.current || isMuted || !oscMotorRef.current || !motorGainRef.current) return;
    const ctx = audioCtxRef.current;
    
    const targetFreq = 45 + speed * 135;
    oscMotorRef.current.frequency.setTargetAtTime(targetFreq, ctx.currentTime, 0.1);
    
    const targetVol = speed * 0.08;
    motorGainRef.current.gain.setTargetAtTime(targetVol, ctx.currentTime, 0.15);
  }, [isMuted]);

  // Fanfare / Celebration Sound Effect (rising futuristic synth arpeggio)
  const playCelebration = useCallback(() => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C major arpeggio
    const duration = 0.12;
    
    notes.forEach((freq, index) => {
      const time = ctx.currentTime + index * 0.065;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      
      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(0.08, time + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
      
      osc.start(time);
      osc.stop(time + duration);
    });
  }, [isMuted]);

  // Standard component cleanup on unmount
  useEffect(() => {
    return () => {
      isPlayingMusicRef.current = false;
      osc1Ref.current?.stop();
      osc2Ref.current?.stop();
      lfoRef.current?.stop();
      oscMotorRef.current?.stop();
      audioCtxRef.current?.close();
    };
  }, []);

  return {
    isMuted,
    initAudio,
    playDrone,
    playClick,
    playHover,
    playSweep,
    toggleMute,
    setMotorSpeed,
    playCelebration
  };
}
