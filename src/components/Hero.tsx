'use client';

import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { gsap } from 'gsap';

interface HeroProps {
  playClick: () => void;
  playHover: () => void;
  scrollToSection?: (index: number) => void;
}

const roles = [
  "AI Developer",
  "Fullstack Developer",
  "Product Engineer",
  "Freelancer",
  "Problem Solver"
];

export function Hero({ playClick, playHover, scrollToSection }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Background Video Setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const hlsSource = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true
      });
      hls.loadSource(hlsSource);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(err => console.log("Video autoPlay blocked:", err));
      });
      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = hlsSource;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(err => console.log("Video autoPlay blocked:", err));
      });
    }
  }, []);

  // Role Loop Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo('.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      );
      
      tl.fromTo('.blur-in',
        { opacity: 0, y: 20, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, stagger: 0.1, delay: 0.3 },
        '-=0.8'
      );
    });

    return () => ctx.revert();
  }, []);

  const handleCTA = (index: number) => {
    playClick();
    if (scrollToSection) {
      scrollToSection(index);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center overflow-hidden">
      {/* Loop video container */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden bg-bg">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 opacity-75"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl px-6 text-center select-none flex flex-col items-center">
        {/* Eyebrow */}
        <div className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8 font-mono">
          COLLECTION '26
        </div>

        {/* Name */}
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Hariom Ojha
        </h1>

        {/* Role line */}
        <div className="blur-in text-lg md:text-2xl text-text-primary mb-6 min-h-[40px] flex items-center justify-center gap-1 sm:gap-2">
          <span>A</span>
          <span className="font-display italic text-text-primary relative inline-block min-w-[150px] md:min-w-[210px] text-left">
            <span key={roleIndex} className="animate-role-fade-in inline-block text-[#89AACC]">
              {roles[roleIndex]}
            </span>
          </span>
          <span>lives in India.</span>
        </div>

        {/* Description */}
        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in flex gap-4 items-center justify-center">
          {/* See Works (scrolls to 1st project index 2) */}
          <button
            onMouseEnter={playHover}
            onClick={() => handleCTA(2)}
            className="relative group rounded-full text-sm font-semibold px-7 py-3.5 bg-text-primary text-bg hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <span className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ inset: '-2px' }} />
            <span className="absolute inset-0 rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 group-hover:text-text-primary transition-colors duration-300">
              See Works
            </span>
          </button>

          {/* Reach out... (scrolls to contact index 8) */}
          <button
            onMouseEnter={playHover}
            onClick={() => handleCTA(8)}
            className="relative group rounded-full text-sm font-semibold px-7 py-3.5 border-2 border-stroke bg-bg text-text-primary hover:border-transparent hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <span className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ inset: '-2px' }} />
            <span className="absolute inset-0 rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">
              Reach out...
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
