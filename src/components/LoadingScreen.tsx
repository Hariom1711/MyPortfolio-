'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  initAudio: () => void;
  playDrone: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

export function LoadingScreen({ onComplete, initAudio, playDrone, isMuted, toggleMute }: LoadingScreenProps) {
  const [isStarting, setIsStarting] = useState(false);
  const [count, setCount] = useState(0);
  const [soundChoice, setSoundChoice] = useState<boolean | null>(null);

  // Ignition boot-up countdown loop (000 -> 100 over 1600ms)
  useEffect(() => {
    if (!isStarting) return;

    let startTime: number | null = null;
    const duration = 1600;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentCount = Math.floor(progress * 100);
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isStarting, onComplete]);

  const handleStart = () => {
    // If sound was enabled, initialize and play the audio oscillator drone
    if (soundChoice !== false) {
      initAudio();
      playDrone();
    }
    setIsStarting(true);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col justify-between bg-bg p-8 md:p-16 select-none overflow-hidden">
      {/* Top Header */}
      <div className="flex justify-between items-start w-full">
        <span className="text-xs text-muted uppercase tracking-[0.3em] font-body">
          HARIOM OJHA
        </span>
        <span className="text-xs text-muted/60 font-mono">
          {isStarting ? "SYS: BOOTING" : "SYS: READY"}
        </span>
      </div>

      {/* Center Content */}
      <div className="flex items-center justify-center flex-grow">
        <AnimatePresence mode="wait">
          {!isStarting ? (
            // 1. Interactive Enter Options (Lempens Style) - Shown immediately
            <motion.div
              key="setup"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col items-center max-w-md text-center p-6 md:p-8 rounded-3xl border border-stroke bg-surface/30 backdrop-blur-md"
            >
              <span className="text-[10px] text-muted uppercase tracking-[0.25em] mb-2 font-mono">For the best experience</span>
              <h2 className="text-xl md:text-2xl font-display italic text-text-primary mb-6">
                Turn your sound on / Switch to desktop
              </h2>

              {/* Sound Option Toggle */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setSoundChoice(true)}
                  className={`text-xs px-5 py-2.5 rounded-full border transition-all duration-300 ${
                    soundChoice === true || soundChoice === null
                      ? 'bg-text-primary text-bg border-transparent font-semibold shadow-md'
                      : 'border-stroke text-muted hover:text-text-primary'
                  }`}
                >
                  Enable Audio
                </button>
                <button
                  onClick={() => setSoundChoice(false)}
                  className={`text-xs px-5 py-2.5 rounded-full border transition-all duration-300 ${
                    soundChoice === false
                      ? 'bg-text-primary text-bg border-transparent font-semibold shadow-md'
                      : 'border-stroke text-muted hover:text-text-primary'
                  }`}
                >
                  Mute
                </button>
              </div>

              {/* Cockpit Ignition ENGINE START Push-Button */}
              <button
                onClick={handleStart}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-[#ef233c] to-[#9b2226] border-4 border-zinc-700 shadow-[0_0_20px_rgba(239,35,60,0.4)] flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group relative overflow-hidden shrink-0 mt-4"
              >
                {/* Glow ring */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-50" />
                <span className="absolute rounded-full border border-white/10" style={{ inset: '2px' }} />
                <span className="absolute rounded-full bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping" style={{ inset: '0px' }} />
                
                {/* Button Label */}
                <span className="relative z-10 text-[9px] text-zinc-300 font-semibold tracking-wider font-mono">ENGINE</span>
                <span className="relative z-10 text-[14px] text-white font-bold uppercase tracking-widest font-mono">START</span>
                <span className="relative z-10 text-[7px] text-red-300/80 font-bold tracking-tighter mt-0.5">STOP</span>
              </button>
            </motion.div>
          ) : (
            // 2. Interactive Terminal Console Bootloader (Runs after engine start)
            <motion.div
              key="booting"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center max-w-md w-full text-center p-6 md:p-8 rounded-3xl border border-stroke bg-[#06140b] font-mono text-[#4ade80] shadow-[0_0_20px_rgba(74,222,128,0.15)] shadow-inner"
            >
              <span className="text-[10px] text-[#4ade80]/60 uppercase tracking-[0.25em] mb-4">SYSTEM BOOT IN PROGRESS</span>
              <div className="flex flex-col gap-2 w-full text-left text-xs mb-6 h-24 overflow-hidden">
                <div>&gt; CONNECTING SYSTEM PORTS... OK</div>
                {count > 25 && <div>&gt; MOUNTING GRID WINDING ROAD... OK</div>}
                {count > 50 && <div>&gt; IGNITING SYNTH SOUND ENGINE... OK</div>}
                {count > 75 && <div>&gt; READY TO ROLL OUT...</div>}
              </div>
              <div className="text-5xl font-bold font-mono tracking-tight tabular-nums mb-4">
                {String(count).padStart(3, "0")}%
              </div>
              <div className="w-full h-1.5 bg-[#102d18] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#4ade80] transition-all duration-75"
                  style={{ width: `${count}%` }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
