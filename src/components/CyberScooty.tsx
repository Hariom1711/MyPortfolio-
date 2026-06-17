'use client';

import { useEffect, useRef, useState } from 'react';

interface CyberScootyProps {
  scrollVelocity: number;
  smoothScrollY: number;
  theme: 'dark' | 'light';
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
}

export function CyberScooty({ scrollVelocity, smoothScrollY, theme }: CyberScootyProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const velocityRef = useRef(scrollVelocity);

  // Ref to track active particle count to avoid calling setParticles when idle and empty
  const particlesCountRef = useRef(0);

  // Sync scroll velocity changes to a ref to avoid recreation of the animation loop
  useEffect(() => {
    velocityRef.current = scrollVelocity;
  }, [scrollVelocity]);

  // Exhaust Particle Animation Loop (uses setInterval to prevent React render loop warnings)
  useEffect(() => {
    let particleIdCounter = 0;

    const tick = () => {
      const currentSpeed = Math.abs(velocityRef.current);
      
      // OPTIMIZATION: Bypass calling setParticles entirely if no particles exist and vehicle is idle
      if (particlesCountRef.current === 0 && currentSpeed <= 0.2) {
        return;
      }
      
      setParticles((prev) => {
        // 1. Move and fade existing particles
        let updated = prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            opacity: p.opacity - 0.04,
            size: Math.max(0, p.size - 0.15)
          }))
          .filter((p) => p.opacity > 0 && p.size > 0);

        // 2. Spawn new particles based on velocity
        if (currentSpeed > 0.2 && Math.random() < 0.5) {
          const spawnCount = Math.min(Math.ceil(currentSpeed * 0.12), 3);
          for (let i = 0; i < spawnCount; i++) {
            updated.push({
              id: particleIdCounter++,
              x: 18, // tailpipe position
              y: 104 + (Math.random() - 0.5) * 4,
              size: 2.5 + Math.random() * 3,
              opacity: 0.85,
              vx: -3.5 - Math.random() * 2 - (currentSpeed * 0.2),
              vy: (Math.random() - 0.5) * 1.5
            });
          }
        }
        
        particlesCountRef.current = updated.length;
        return updated.slice(-30);
      });
    };

    const interval = setInterval(tick, 30);
    return () => clearInterval(interval);
  }, []);

  // Compute wheel rotation angle based on smooth scroll position
  const rotationAngle = (smoothScrollY * 0.8) % 360;

  // Compute dynamic physical feedback:
  // - Bobbing: vibration
  const speed = Math.abs(scrollVelocity);
  const bobFreq = 0.008 + speed * 0.004;
  const bobAmt = 1.0 + Math.min(speed * 0.1, 1.5);
  const bob = Math.sin(Date.now() * bobFreq) * bobAmt;

  // - Pitch tilt: tilts along the hills (managed externally by page.tsx slope)
  // We can also inject a tiny velocity-based acceleration tilt here:
  const accelTilt = Math.min(Math.max(scrollVelocity * -0.3, -4), 4);

  // Styling properties depending on the active theme
  const isLight = theme === 'light';
  
  // Scooter colors
  const chassisGradStart = isLight ? '#f3722c' : '#22293a'; // Vibrant Orange vs Dark Slate
  const chassisGradEnd = isLight ? '#ba2d0b' : '#0d1017';   // Crimson vs Deep Dark Metal
  const accentNeon = isLight ? '#f94144' : '#4E85BF';        // Racing Red vs Cyber Blue
  const accentLight = isLight ? '#f9c74f' : '#89AACC';       // Yellow vs Cyan
  
  // Wheel colors
  const wheelTire = isLight ? '#1f242d' : '#080a0f';
  const wheelSpokes = isLight ? '#4f5b66' : '#252e3d';
  const wheelGlow = isLight ? 'url(#no-glow)' : 'url(#glow-cyan)';

  // Rider colors
  const jacketColor = isLight ? '#457b9d' : '#1c2331';       // Denim Blue vs Slate Grey
  const helmetColor = isLight ? '#e63946' : '#0f1217';       // Glossy Red vs Matte Black
  const visorColorStart = isLight ? '#ffd166' : '#a3c4f3';    // Golden Gold vs Cyber Cyan
  const visorColorEnd = isLight ? '#f72585' : '#4e85bf';

  return (
    <div 
      style={{
        transform: `translate3d(0, ${bob}px, 0) rotate(${accelTilt}deg)`,
        transformOrigin: '70% 80%'
      }}
      className="relative w-[180px] h-[150px] transition-transform duration-100 ease-out pointer-events-none select-none"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 180 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Headlight cone gradient */}
          <linearGradient id="headlight-beam" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stopColor={accentLight} stopOpacity="0.45" />
            <stop offset="25%" stopColor={accentLight} stopOpacity="0.2" />
            <stop offset="100%" stopColor={accentLight} stopOpacity="0.0" />
          </linearGradient>

          {/* 3D Shaded Scooter Chassis */}
          <linearGradient id="scooter-chassis" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={chassisGradStart} />
            <stop offset="50%" stopColor={chassisGradStart} />
            <stop offset="100%" stopColor={chassisGradEnd} />
          </linearGradient>

          {/* 3D Shaded Seat Cushion */}
          <linearGradient id="seat-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isLight ? '#7e5a3c' : '#2d3748'} />
            <stop offset="100%" stopColor={isLight ? '#3e2a18' : '#1a202c'} />
          </linearGradient>

          {/* Rider Visor reflection */}
          <linearGradient id="visor-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={visorColorStart} />
            <stop offset="100%" stopColor={visorColorEnd} />
          </linearGradient>

          {/* Neon Glow Filters */}
          <filter id="glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          
          <filter id="glow-light" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Dummy filter for light mode with no glow */}
          <filter id="no-glow" x="0%" y="0%" width="100%" height="100%">
            <feOffset dx="0" dy="0" />
          </filter>
        </defs>

        {/* Headlight beam (disable light cone in light mode daylight) */}
        {!isLight && (
          <polygon 
            points="138,98 280,70 280,135" 
            fill="url(#headlight-beam)" 
            className="mix-blend-screen" 
          />
        )}

        {/* Trail Exhaust Particles */}
        {particles.map((p) => (
          <circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={p.size}
            fill={accentLight}
            opacity={p.opacity}
            filter={isLight ? '' : 'url(#glow-cyan)'}
          />
        ))}

        {/* 3D Perspective Chassis Mechanicals (Swingarm and Forks) */}
        {/* Rear swingarm */}
        <path d="M 45 120 L 75 120 L 96 98" stroke={isLight ? '#2a2e38' : '#181e2b'} strokeWidth="5" strokeLinecap="round" />
        {/* Front fork steering column */}
        <path d="M 130 120 L 116 75 L 121 58" stroke={isLight ? '#3a414f' : '#222a38'} strokeWidth="5.5" strokeLinecap="round" />

        {/* Scooter Main Deck / Floorboard (Tilted Perspective Deck) */}
        <path d="M 52 120 L 120 120" stroke={accentNeon} strokeWidth="5" filter={wheelGlow} strokeLinecap="round" />
        {/* Rubber Deck mat */}
        <path d="M 58 116 L 114 116" stroke="#12131a" strokeWidth="2.5" strokeLinecap="round" />

        {/* Rear Cowl / Vespa Side Panel (Glossy 3D rounded sphere) */}
        <path 
          d="M 52 113 Q 32 110 32 90 Q 32 73 55 73 Q 78 73 83 93 Q 88 113 52 113 Z" 
          fill="url(#scooter-chassis)" 
          stroke={isLight ? '#9a2008' : '#151a24'} 
          strokeWidth="1.2" 
        />
        {/* Highlights for 3D curvature */}
        <path d="M 38 86 Q 52 77 70 81" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
        {/* Side ventilation grille detail */}
        <path d="M 46 95 L 56 91 M 48 99 L 58 95 M 50 103 L 60 99" stroke={isLight ? '#5c1003' : '#0c0e12'} strokeWidth="1.5" strokeLinecap="round" />

        {/* Leather Seat (3D tilted cushion) */}
        <path 
          d="M 50 74 Q 65 71 82 71 Q 88 71 88 76 Q 88 83 80 83 Q 65 83 50 81 Q 45 79 50 74 Z" 
          fill="url(#seat-grad)" 
          stroke={isLight ? '#2d1d10' : '#0c0e12'} 
          strokeWidth="1.2" 
        />
        {/* Seat trim stitching line */}
        <path d="M 54 80 C 65 80 78 80 84 79" stroke={isLight ? '#a68059' : '#4a5568'} strokeWidth="0.8" strokeDasharray="1.5 1.5" fill="none" />

        {/* Front fairing/shield (perspective cylinder) */}
        <path 
          d="M 124 58 L 122 84 C 121 98 117 114 112 118" 
          stroke="url(#scooter-chassis)" 
          strokeWidth="7" 
          strokeLinecap="round" 
        />
        <path 
          d="M 124 58 L 122 84 C 121 98 117 114 112 118" 
          stroke="#ffffff" 
          strokeWidth="1.2" 
          strokeLinecap="round"
          opacity="0.25"
        />

        {/* Rider Avatar Body */}
        {/* Legs / Jeans */}
        <path d="M 74 95 Q 81 72 98 70" stroke={isLight ? '#283655' : '#0d1014'} strokeWidth="9.5" strokeLinecap="round" fill="none" />
        {/* Windbreaker Jacket */}
        <path d="M 83 72 L 91 46" stroke={jacketColor} strokeWidth="13.5" strokeLinecap="round" />
        
        {/* Flapping jacket tail (animated) */}
        <path 
          d="M 76 62 Q 68 59 66 52 Q 73 54 81 58" 
          fill={jacketColor} 
          className="origin-[81px_58px]"
          style={{
            animation: speed > 0.1 ? 'jacket-flap 0.16s infinite alternate ease-in-out' : 'jacket-flap 0.4s infinite alternate ease-in-out'
          }}
        />

        {/* Arms and Hands gripping handlebars */}
        <path d="M 88 50 L 109 57" stroke={jacketColor} strokeWidth="6.5" strokeLinecap="round" />
        {/* Handlebars */}
        <path d="M 112 58 L 126 58" stroke={isLight ? '#2b313d' : '#12161f'} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 109 58 L 113 58" stroke={accentLight} strokeWidth="5.5" strokeLinecap="round" />

        {/* Head & Helmet (Glossy Sphere) */}
        <circle cx="95" cy="30" r="9.5" fill={helmetColor} stroke={isLight ? '#5c1003' : '#1c2331'} strokeWidth="0.8" />
        <circle cx="92" cy="27" r="8.5" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 20" opacity="0.4" /> {/* gloss highlight */}
        
        {/* Visor (Reflective Metallic Shield) */}
        <path 
          d="M 95 24 C 100.5 24 104 27 104 32.5 L 98.5 34.5" 
          stroke="url(#visor-grad)" 
          strokeWidth="2.4" 
          strokeLinecap="round" 
          fill="none"
          filter={isLight ? '' : 'url(#glow-cyan)'} 
        />
        {/* Visor reflection highlight line */}
        <path d="M 98 26 L 101 29" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />

        {/* ================= 3D PERSPECTIVE ELLIPTICAL WHEELS ================= */}
        {/* Rear Wheel (Projected via scaleX/scaleY) */}
        <g transform={`translate(45, 120) scale(1, 0.73)`}>
          <g transform={`rotate(${rotationAngle})`}>
            <circle cx="0" cy="0" r="16.5" stroke={wheelTire} strokeWidth="5" fill="none" />
            <circle cx="0" cy="0" r="14" stroke={accentNeon} strokeWidth="2.2" fill="none" filter={wheelGlow} />
            {/* Spokes */}
            <line x1="-12" y1="0" x2="12" y2="0" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="0" y1="-12" x2="0" y2="12" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="-8.5" y1="-8.5" x2="8.5" y2="8.5" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="-8.5" y1="8.5" x2="8.5" y2="-8.5" stroke={wheelSpokes} strokeWidth="2.2" />
            {/* Center axle cap */}
            <circle cx="0" cy="0" r="4.5" fill={isLight ? '#4f5b66' : '#0f131a'} stroke={wheelSpokes} strokeWidth="1" />
          </g>
        </g>

        {/* Front Wheel (Projected via scaleX/scaleY) */}
        <g transform={`translate(130, 120) scale(1, 0.73)`}>
          <g transform={`rotate(${rotationAngle})`}>
            <circle cx="0" cy="0" r="16.5" stroke={wheelTire} strokeWidth="5" fill="none" />
            <circle cx="0" cy="0" r="14" stroke={accentNeon} strokeWidth="2.2" fill="none" filter={wheelGlow} />
            {/* Spokes */}
            <line x1="-12" y1="0" x2="12" y2="0" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="0" y1="-12" x2="0" y2="12" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="-8.5" y1="-8.5" x2="8.5" y2="8.5" stroke={wheelSpokes} strokeWidth="2.2" />
            <line x1="-8.5" y1="8.5" x2="8.5" y2="-8.5" stroke={wheelSpokes} strokeWidth="2.2" />
            {/* Center axle cap */}
            <circle cx="0" cy="0" r="4.5" fill={isLight ? '#4f5b66' : '#0f131a'} stroke={wheelSpokes} strokeWidth="1" />
          </g>
        </g>
      </svg>

      <style jsx>{`
        @keyframes jacket-flap {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(-10deg) translate(-1px, 2px);
          }
        }
      `}</style>
    </div>
  );
}
