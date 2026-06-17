'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { LoadingScreen } from '../components/LoadingScreen';
import { SpaceStarfield } from '../components/SpaceStarfield';
import { Hero } from '../components/Hero';
import { AboutSkills } from '../components/AboutSkills';
import { SelectedWorks } from '../components/SelectedWorks';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { Journal } from '../components/Journal';
import { Stats } from '../components/Stats';
import { Contact } from '../components/Contact';
import { ResumeModal } from '../components/ResumeModal';
import { useWebAudio } from '../hooks/useWebAudio';
import { CyberScooty } from '../components/CyberScooty';
import { CyberSkyline } from '../components/CyberSkyline';

function ConfettiEffect() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string; size: number; delay: number; shape: 'circle' | 'square' | 'triangle'; angle: number }[]>([]);

  useEffect(() => {
    const colors = ['#ffd166', '#ef4444', '#10b981', '#4E85BF', '#a855f7', '#f43f5e', '#06b6d4'];
    const shapes: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];
    const p = Array.from({ length: 80 }).map((_, i) => {
      const isLeft = i % 2 === 0;
      return {
        id: i,
        x: isLeft ? Math.random() * 8 : 92 + Math.random() * 8,
        y: 95 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 5 + Math.random() * 8,
        delay: Math.random() * 1.8,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        angle: (isLeft ? 45 : 135) + (Math.random() - 0.5) * 40
      };
    });
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden w-full h-full">
      <div className="absolute bottom-6 left-6 text-6xl animate-bounce duration-[1500ms]">🎉</div>
      <div className="absolute bottom-6 right-6 text-6xl animate-bounce duration-[1500ms] transform scale-x-[-1]">🎉</div>

      {particles.map((p) => {
        const style: React.CSSProperties = {
          position: 'absolute',
          left: `${p.x}vw`,
          top: `${p.y}vh`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          backgroundColor: p.shape !== 'triangle' ? p.color : 'transparent',
          opacity: 0.9,
          transform: `rotate(${Math.random() * 360}deg)`,
          animationName: p.angle < 90 ? 'confetti-shoot-left' : 'confetti-shoot-right',
          animationDuration: '3.6s',
          animationDelay: `${p.delay}s`,
          animationTimingFunction: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
          animationIterationCount: 1,
          animationFillMode: 'forwards',
        };

        if (p.shape === 'circle') {
          style.borderRadius = '50%';
        } else if (p.shape === 'triangle') {
          style.borderLeft = `${p.size / 2}px solid transparent`;
          style.borderRight = `${p.size / 2}px solid transparent`;
          style.borderBottom = `${p.size}px solid ${p.color}`;
        }

        return <div key={p.id} style={style} />;
      })}

      <style jsx>{`
        @keyframes confetti-shoot-left {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 1;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh) translateX(55vw) rotate(720deg);
            opacity: 0;
          }
        }
        @keyframes confetti-shoot-right {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 1;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh) translateX(-55vw) rotate(-720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [logoHovered, setLogoHovered] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showCelebration, setShowCelebration] = useState(false);

  // Inertia Scroll States (React States for driving layout render changes)
  const [smoothScrollY, setSmoothScrollY] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);

  // Web Audio Synth Hook
  const {
    isMuted,
    initAudio,
    playDrone,
    playClick,
    playHover,
    playSweep,
    toggleMute,
    setMotorSpeed,
    playCelebration
  } = useWebAudio();

  // Scroll Easing Refs to ensure values persist across renders and do not cause re-mount reset loops
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const lastScrollRef = useRef(0);
  const isRunningRef = useRef(false);
  const animIdRef = useRef<number>(0);
  const celebrationPlayedRef = useRef(false);
  const celebrationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate horizontal position coordinates (max Scroll height is 13000 - innerHeight)
  const maxScrollY = typeof window !== 'undefined' ? Math.max(13000 - window.innerHeight, 1000) : 12000;
  const progress = maxScrollY > 0 ? smoothScrollY / maxScrollY : 0;
  const currentX = progress * 800; // Translate over 0 to 800vw (9 sections = 8 intervals of 100vw)

  // Refs to track state updates and avoid duplicate setState triggers causing React loop warnings
  const lastSmoothScrollYRef = useRef(0);
  const lastScrollVelocityRef = useRef(0);

  // 1. Damped Scroll Interpolation Loop (Inertia Easing)
  useEffect(() => {
    if (isLoading) return;

    const updateInertia = () => {
      const diff = targetScrollRef.current - currentScrollRef.current;
      
      if (Math.abs(diff) > 0.5) {
        currentScrollRef.current += diff * 0.08;
        
        // Only trigger smoothScrollY setState if the change is significant (at least 1px)
        if (Math.abs(lastSmoothScrollYRef.current - currentScrollRef.current) > 1.0) {
          setSmoothScrollY(currentScrollRef.current);
          lastSmoothScrollYRef.current = currentScrollRef.current;
        }
        
        const velocity = currentScrollRef.current - lastScrollRef.current;
        // Only trigger scrollVelocity setState if the change is significant (at least 0.2)
        if (Math.abs(lastScrollVelocityRef.current - velocity) > 0.2) {
          setScrollVelocity(velocity);
          lastScrollVelocityRef.current = velocity;
        }
        lastScrollRef.current = currentScrollRef.current;
        
        animIdRef.current = requestAnimationFrame(updateInertia);
      } else {
        currentScrollRef.current = targetScrollRef.current;
        
        // Settle at exact target values and suppress repeated updates
        if (Math.abs(lastSmoothScrollYRef.current - currentScrollRef.current) > 0.5) {
          setSmoothScrollY(currentScrollRef.current);
          lastSmoothScrollYRef.current = currentScrollRef.current;
        }
        if (Math.abs(lastScrollVelocityRef.current) > 0.05) {
          setScrollVelocity(0);
          lastScrollVelocityRef.current = 0;
        }
        lastScrollRef.current = currentScrollRef.current;
        isRunningRef.current = false;
      }
    };

    const handleScroll = () => {
      targetScrollRef.current = window.scrollY;
      
      if (!isRunningRef.current) {
        isRunningRef.current = true;
        animIdRef.current = requestAnimationFrame(updateInertia);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial check (non-blocking)
    if (window.scrollY > 0) {
      targetScrollRef.current = window.scrollY;
      isRunningRef.current = true;
      animIdRef.current = requestAnimationFrame(updateInertia);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, [isLoading]);

  // 2. Play sweep sound on page sections depth crossover
  const lastSectionRef = useRef('home');
  useEffect(() => {
    const currentSection = activeSection;
    if (currentSection !== lastSectionRef.current) {
      playSweep();
      lastSectionRef.current = currentSection;
    }
  }, [activeSection, playSweep]);

  // 3. Update motor sound speed based on scroll velocity
  useEffect(() => {
    if (isLoading) return;
    // Map velocity to a range from 0 to 1
    const speed = Math.min(Math.abs(scrollVelocity) / 30, 1.0);
    setMotorSpeed(speed);
  }, [scrollVelocity, isLoading, setMotorSpeed]);

  // 4. Celebration sound and UI toast trigger when crossing the finish line
  useEffect(() => {
    if (isLoading) return;
    if (progress >= 0.995) {
      if (!celebrationPlayedRef.current) {
        celebrationPlayedRef.current = true;
        playCelebration();
        setShowCelebration(true);
        
        // Clear any existing timer just in case
        if (celebrationTimeoutRef.current) clearTimeout(celebrationTimeoutRef.current);
        
        // Auto-hide the hologram card and confetti after 5 seconds to improve visibility
        celebrationTimeoutRef.current = setTimeout(() => {
          setShowCelebration(false);
        }, 5000);
      }
    } else if (progress < 0.98) {
      // Reset indicator so that scrolling back allows re-triggering the celebration fanfare
      celebrationPlayedRef.current = false;
      setShowCelebration(false);
      if (celebrationTimeoutRef.current) {
        clearTimeout(celebrationTimeoutRef.current);
        celebrationTimeoutRef.current = null;
      }
    }
  }, [progress, isLoading, playCelebration]);

  // Clean up celebration timer on unmount
  useEffect(() => {
    return () => {
      if (celebrationTimeoutRef.current) clearTimeout(celebrationTimeoutRef.current);
    };
  }, []);

  // 5. Keyboard arrow navigation (Left / Right keys)
  useEffect(() => {
    if (isLoading) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keypresses if user is typing in forms or if modal is open
      if (
        document.activeElement?.tagName === 'INPUT' || 
        document.activeElement?.tagName === 'TEXTAREA' ||
        isResumeOpen
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        playClick();
        const currentIndex = Math.min(8, Math.max(0, Math.round((currentScrollRef.current / maxScrollY) * 8)));
        const nextIndex = Math.min(currentIndex + 1, 8);
        scrollToSection(nextIndex);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        playClick();
        const currentIndex = Math.min(8, Math.max(0, Math.round((currentScrollRef.current / maxScrollY) * 8)));
        const nextIndex = Math.max(currentIndex - 1, 0);
        scrollToSection(nextIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLoading, maxScrollY, isResumeOpen, playClick]);

  // 6. Auto-scroll to section on element focus (accessibility/tab support)
  useEffect(() => {
    if (isLoading) return;

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const sectionElements = document.querySelectorAll('[data-section-idx]');
      sectionElements.forEach((el) => {
        if (el.contains(target)) {
          const idxAttr = el.getAttribute('data-section-idx');
          if (idxAttr !== null) {
            const index = parseInt(idxAttr, 10);
            scrollToSection(index);
          }
        }
      });
    };

    window.addEventListener('focusin', handleFocusIn);
    return () => window.removeEventListener('focusin', handleFocusIn);
  }, [isLoading]);

  // Hill Climb Winding Road Height profile logic (Y in pixels from road base)
  const getRoadY = (xVw: number) => {
    if (xVw < 25 || xVw > 825) return 60;
    const stationIndex = Math.floor(xVw / 100);
    const progressWithinStation = (xVw % 100) / 100;
    
    // Sine wave transition (flat at stations, wavy in between)
    const wave = Math.sin(progressWithinStation * Math.PI) * 45;
    const waveSign = [
      -0.4, // index 0 (valley)
      0.8,  // index 1 (hill)
      -0.6, // index 2 (valley)
      1.2,  // index 3 (steep hill)
      -0.8, // index 4 (valley)
      0.9,  // index 5 (hill)
      -0.5, // index 6 (valley)
      0.7,  // index 7 (hill)
      0.0   // index 8 (flat)
    ][stationIndex] || 0;
    
    return 60 + wave * waveSign;
  };

  // Slope / Tilt angle calculation (in degrees)
  const getRoadSlope = (xVw: number) => {
    const delta = 0.25;
    const y1 = getRoadY(xVw - delta);
    const y2 = getRoadY(xVw + delta);
    const vwInPx = typeof window !== 'undefined' ? window.innerWidth / 100 : 10;
    const dx = 2 * delta * vwInPx;
    const dy = y2 - y1;
    const angleRad = Math.atan2(dy, dx);
    const angleDeg = angleRad * (180 / Math.PI);
    return { height: y1, angle: -angleDeg }; // Negative because SVG Y goes down
  };

  // Sample road elevation & slope at scooter fixed screen position (25vw ahead of currentX translation)
  const scooterTrackX = currentX + 25;
  const roadInfo = getRoadSlope(scooterTrackX);

  // Generate SVG path for the rolling road surface
  const roadPathString = useMemo(() => {
    let path = 'M 0 256';
    for (let x = 0; x <= 900; x += 2) {
      const y = getRoadY(x);
      const svgY = 220 - y;
      path += ` L ${x * 10} ${svgY}`;
    }
    path += ' L 9000 256 L 0 256 Z';
    return path;
  }, []);

  // Generate SVG path for the center dashed lane divider
  const dashedLinePathString = useMemo(() => {
    let path = '';
    for (let x = 0; x <= 900; x += 2) {
      const y = getRoadY(x);
      const svgY = 220 - y + 3.5;
      if (x === 0) {
        path += `M 0 ${svgY}`;
      } else {
        path += ` L ${x * 10} ${svgY}`;
      }
    }
    return path;
  }, []);

  // Scroll to a specific section by its index
  const scrollToSection = (index: number) => {
    const maxScrollYVal = window.innerHeight ? 13000 - window.innerHeight : 12000;
    const targetY = (index / 8) * maxScrollYVal;
    window.scrollTo({
      top: targetY,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    scrollToSection(index);
  };

  // Prev / Next button click handlers
  const handlePrevClick = () => {
    playClick();
    const currentIndex = Math.min(8, Math.max(0, Math.round((smoothScrollY / maxScrollY) * 8)));
    const nextIndex = Math.max(currentIndex - 1, 0);
    scrollToSection(nextIndex);
  };

  const handleNextClick = () => {
    playClick();
    const currentIndex = Math.min(8, Math.max(0, Math.round((smoothScrollY / maxScrollY) * 8)));
    const nextIndex = Math.min(currentIndex + 1, 8);
    scrollToSection(nextIndex);
  };

  // Dual Resume handler: downloads file AND opens screen modal
  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    setIsResumeOpen(true);
    
    // Programmatic trigger for local file download
    const link = document.createElement('a');
    link.href = '/Resume_Hariom_Ojha.pdf';
    link.download = 'Resume_Hariom_Ojha.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Scroll to Experience section (index 6)
    scrollToSection(6);
  };

  // Define horizontal sections list
  const sections = [
    { id: 'home', component: <Hero playClick={playClick} playHover={playHover} scrollToSection={scrollToSection} /> },
    { id: 'about-skills', component: <AboutSkills playClick={playClick} playHover={playHover} /> },
    { id: 'project-1', component: <SelectedWorks projectIndex={0} playClick={playClick} playHover={playHover} /> },
    { id: 'project-2', component: <SelectedWorks projectIndex={1} playClick={playClick} playHover={playHover} /> },
    { id: 'project-3', component: <SelectedWorks projectIndex={2} playClick={playClick} playHover={playHover} /> },
    { id: 'project-4', component: <SelectedWorks projectIndex={3} playClick={playClick} playHover={playHover} /> },
    { id: 'experience', component: <ExperienceTimeline playClick={playClick} playHover={playHover} /> },
    { id: 'journal', component: <Journal playClick={playClick} playHover={playHover} /> },
    { id: 'contact-pane', component: (
        <div className="w-full h-full flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center max-w-5xl px-6 pt-16 md:pt-24">
          <div className="w-full md:w-5/12">
            <Stats />
          </div>
          <div className="w-full md:w-7/12">
            <Contact playClick={playClick} playHover={playHover} />
          </div>
        </div>
      ) 
    }
  ];

  // Update active section based on scroll progress (guarded against redundant state updates)
  useEffect(() => {
    const y = smoothScrollY;
    const targetSection = y < 1000 ? 'home' : (y < 8500 ? 'work' : (y < 10500 ? 'resume' : 'contact'));
    setActiveSection((prev) => prev !== targetSection ? targetSection : prev);
  }, [smoothScrollY]);

  // Infinite repeating road lines translate X calculation (for flat segments)
  const dashedTranslateX = (-smoothScrollY * 1.8) % 40;

  // Road Decorations layout coordinate markers
  const roadDecorations = [
    { x: '50vw', type: 'lamp' },
    { x: '130vw', type: 'sign', label: 'ABOUT' },
    { x: '170vw', type: 'lamp' },
    { x: '250vw', type: 'lamp' },
    { x: '350vw', type: 'sign', label: 'WORKS' },
    { x: '450vw', type: 'lamp' },
    { x: '550vw', type: 'lamp' },
    { x: '650vw', type: 'lamp' },
    { x: '750vw', type: 'sign', label: 'TIMELINE' },
    { x: '850vw', type: 'lamp' },
    { x: '950vw', type: 'lamp' },
    { x: '1050vw', type: 'sign', label: 'CONTACT' },
    { x: '1150vw', type: 'lamp' },
  ];

  // Dynamic HUD Dashboard States & Sky Transitions
  const odo = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const gear = scrollVelocity > 0.1 ? 'D' : (scrollVelocity < -0.1 ? 'R' : 'N');
  const rpm = Math.min(8000, 1000 + Math.abs(scrollVelocity) * 350);
  const speedMph = Math.min(60, Math.round(Math.abs(scrollVelocity) * 2));

  const skyBackgroundStyle = useMemo(() => {
    if (theme === 'dark') return {};
    let skyColor = 'linear-gradient(to bottom, #a2d2ff, #e8f0fe)';
    if (progress <= 0.25) {
      const ratio = progress / 0.25;
      const r = Math.round(162 + (251 - 162) * ratio);
      const g = Math.round(210 + (194 - 210) * ratio);
      const b = Math.round(255 + (152 - 255) * ratio);
      skyColor = `linear-gradient(to bottom, rgb(${r}, ${g}, ${b}), #ffecd2)`;
    } else if (progress <= 0.7) {
      const ratio = (progress - 0.25) / 0.45;
      const r = Math.round(251 + (224 - 251) * ratio);
      const g = Math.round(194 + (86 - 194) * ratio);
      const b = Math.round(152 + (126 - 152) * ratio);
      skyColor = `linear-gradient(to bottom, rgb(${r}, ${g}, ${b}), #fcb69f)`;
    } else {
      const ratio = (progress - 0.7) / 0.3;
      const r = Math.round(224 + (43 - 224) * ratio);
      const g = Math.round(86 + (27 - 86) * ratio);
      const b = Math.round(126 + (84 - 126) * ratio);
      skyColor = `linear-gradient(to bottom, rgb(${r}, ${g}, ${b}), #1f1a3a)`;
    }
    return { background: skyColor };
  }, [progress, theme]);

  const roadsideSigns = [
    { x: '80vw', label: 'CAUTION: SPEED LIMIT 60 FPS' },
    { x: '210vw', label: 'DANGER: EXTREME TALENT AHEAD' },
    { x: '380vw', label: 'YIELD FOR AWESOME PORTFOLIOS' },
    { x: '520vw', label: 'BUMPY ROAD: CREATIVE ZONE' },
    { x: '680vw', label: 'EXPERIENCE AHEAD: SLOW DOWN' },
    { x: '780vw', label: 'FINISH LINE: CONGRATS IN ADVANCE' },
  ];

  const floatingAssets = [
    { x: '60vw', y: '15%', type: 'bird' },
    { x: '120vw', y: '25%', type: 'bird' },
    { x: '280vw', y: '20%', type: 'bird' },
    { x: '420vw', y: '10%', type: 'bird' },
    { x: '580vw', y: '30%', type: 'bird' },
    { x: '720vw', y: '15%', type: 'bird' },
    
    { x: '90vw', y: '20%', type: 'drone' },
    { x: '230vw', y: '15%', type: 'drone' },
    { x: '390vw', y: '28%', type: 'drone' },
    { x: '510vw', y: '10%', type: 'drone' },
    { x: '670vw', y: '22%', type: 'drone' },
    { x: '790vw', y: '18%', type: 'drone' },
  ];

  return (
    <>
      {isLoading ? (
        <LoadingScreen 
          onComplete={() => setIsLoading(false)} 
          initAudio={initAudio}
          playDrone={playDrone}
          isMuted={isMuted}
          toggleMute={toggleMute}
        />
      ) : (
        <div style={{ height: '13000px' }} className={`relative bg-[#030306] text-text-primary select-none overflow-x-hidden w-full ${theme === 'light' ? 'light-mode' : ''}`}>
          {/* WebGL warp-tunnel backdrop */}
          {theme === 'dark' && <SpaceStarfield scrollVelocity={scrollVelocity} />}

          {/* Floating Cinematic Header */}
          <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
            <div className="inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 shadow-lg shadow-black/25 pointer-events-auto">
              
              {/* Interactive Logo */}
              <div
                onMouseEnter={() => {
                  setLogoHovered(true);
                  playHover();
                }}
                onMouseLeave={() => setLogoHovered(false)}
                onClick={(e) => handleNavClick(e, 0)}
                style={{
                  background: logoHovered
                    ? 'linear-gradient(270deg, #89AACC 0%, #4E85BF 100%)'
                    : 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)'
                }}
                className="w-9 h-9 rounded-full p-[1.5px] flex items-center justify-center transition-transform duration-300 hover:scale-110 cursor-pointer"
              >
                <div className="w-full h-full bg-bg rounded-full flex items-center justify-center">
                  <span className="font-display italic text-[13px] text-text-primary">HO</span>
                </div>
              </div>

              <div className="w-px h-5 bg-stroke mx-2 hidden sm:block" />

              {/* Scroll Navigation links */}
              <nav className="flex items-center gap-1 sm:gap-2">
                <a
                  href="#home"
                  onMouseEnter={playHover}
                  onClick={(e) => handleNavClick(e, 0)}
                  className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                    activeSection === 'home'
                      ? 'text-text-primary bg-stroke/60 font-semibold border border-white/5'
                      : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                  }`}
                >
                  Home
                </a>
                
                <a
                  href="#work"
                  onMouseEnter={playHover}
                  onClick={(e) => handleNavClick(e, 2)}
                  className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                    activeSection === 'work'
                      ? 'text-text-primary bg-stroke/60 font-semibold border border-white/5'
                      : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                  }`}
                >
                  Work
                </a>

                {/* Dual action Resume triggers download + UI overlay */}
                <a
                  href="#resume"
                  onMouseEnter={playHover}
                  onClick={handleResumeClick}
                  className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                    activeSection === 'resume'
                      ? 'text-text-primary bg-stroke/60 font-semibold border border-white/5'
                      : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                  }`}
                >
                  Resume
                </a>

                <a
                  href="#contact"
                  onMouseEnter={playHover}
                  onClick={(e) => handleNavClick(e, 8)}
                  className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                    activeSection === 'contact'
                      ? 'text-text-primary bg-stroke/60 font-semibold border border-white/5'
                      : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                  }`}
                >
                  Contact
                </a>
              </nav>

              <div className="w-px h-5 bg-stroke mx-2" />

              {/* Web Audio Mute controller */}
              <button
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  toggleMute();
                }}
                className="relative group text-xs sm:text-sm rounded-full text-text-primary flex items-center justify-center cursor-pointer"
              >
                <span className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
                <span className="relative block bg-surface rounded-full p-2 border border-white/5 group-hover:border-transparent transition-all duration-300">
                  {isMuted ? (
                    <svg className="w-4 h-4 text-muted group-hover:text-text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l2.25 2.25m-10.5-6L4.5 9H1.5v6h3l4.5 3.75V5.25z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-[#89AACC] group-hover:text-[#4E85BF] animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                    </svg>
                  )}
                </span>
              </button>

              <div className="w-px h-5 bg-stroke mx-1" />

              {/* Theme Toggle Controller */}
              <button
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setTheme(prev => prev === 'dark' ? 'light' : 'dark');
                }}
                className="relative group text-xs sm:text-sm rounded-full text-text-primary flex items-center justify-center cursor-pointer"
                title="Toggle Theme"
              >
                <span className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
                <span className="relative block bg-surface rounded-full p-2 border border-white/5 group-hover:border-transparent transition-all duration-300">
                  {theme === 'dark' ? (
                    <svg className="w-4 h-4 text-text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.95 4.95l1.59 1.59m10.91 10.91l1.59 1.59M3 12h2.25m13.5 0H21M6.54 17.46l-1.59 1.59M17.46 6.54l1.59-1.59M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </header>

          {/* Cyber Parallax Skyline Backdrop */}
          <CyberSkyline currentX={currentX} theme={theme} skyStyle={skyBackgroundStyle} />

          {/* 3D Camera Viewport Container -> Now horizontal slider */}
          <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-10 flex items-center">
            
            {/* Horizontal Track */}
            <div 
              style={{
                transform: `translate3d(-${currentX}vw, 0, 0)`,
                width: '900vw'
              }}
              className="absolute inset-y-0 left-0 flex items-center transition-transform duration-150 ease-out"
            >
              {/* Sections */}
              {sections.map((sect, idx) => {
                const sectionX = idx * 100; // in vw
                const diffX = Math.abs(currentX - sectionX);
                
                // Opacity and scale based on horizontal proximity
                let opacity = 0;
                let scale = 0.95;
                if (diffX < 100) {
                  opacity = 1 - diffX / 100;
                  scale = 0.95 + (1 - diffX / 100) * 0.05;
                }

                return (
                  <div
                    key={sect.id}
                    style={{
                      width: '100vw',
                      height: '100%',
                      flexShrink: 0,
                      opacity: opacity,
                      transform: `scale(${scale})`,
                      transition: 'opacity 0.1s ease-out, transform 0.1s ease-out',
                      pointerEvents: opacity > 0.15 ? 'auto' : 'none'
                    }}
                    className="flex items-center justify-center pt-8 pb-32 md:pb-36"
                    data-section-idx={idx}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      {sect.component}
                    </div>
                  </div>
                );
              })}

              {/* Start Checkered Arch (Pitches at 5vw) */}
              <div 
                style={{ 
                  left: '5vw', 
                  bottom: `${getRoadY(5) + 16}px` // Sit on the road surface
                }} 
                className="absolute -translate-x-1/2 w-48 h-56 pointer-events-none select-none z-20"
              >
                <svg width="192" height="224" viewBox="0 0 192 224" fill="none">
                  {/* Pillars */}
                  <rect x="20" y="40" width="16" height="184" fill={theme === 'light' ? '#ef4444' : '#222938'} stroke="#ffffff" strokeWidth="1.5" />
                  {Array.from({ length: 8 }).map((_, i) => (
                    <rect key={i} x="24" y={50 + i * 20} width="8" height="10" fill="#ffffff" />
                  ))}
                  <rect x="156" y="40" width="16" height="184" fill={theme === 'light' ? '#ef4444' : '#222938'} stroke="#ffffff" strokeWidth="1.5" />
                  {Array.from({ length: 8 }).map((_, i) => (
                    <rect key={i} x="160" y={50 + i * 20} width="8" height="10" fill="#ffffff" />
                  ))}
                  {/* Banner */}
                  <rect x="16" y="10" width="160" height="32" rx="4" fill="#0d0e12" stroke="#ffffff" strokeWidth="2" />
                  {/* Checkers */}
                  <rect x="22" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="30" y="22" width="8" height="8" fill="#ffffff" />
                  <rect x="38" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="162" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="154" y="22" width="8" height="8" fill="#ffffff" />
                  <rect x="146" y="14" width="8" height="8" fill="#ffffff" />
                  <text x="96" y="30" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="2">
                    START
                  </text>
                </svg>
              </div>

              {/* Finish Checkered Arch (Pitches at 825vw - absolute end of scooter road travel) */}
              <div 
                style={{ 
                  left: '825vw', 
                  bottom: `${getRoadY(825) + 16}px`
                }} 
                className="absolute -translate-x-1/2 w-48 h-56 pointer-events-none select-none z-20"
              >
                <svg width="192" height="224" viewBox="0 0 192 224" fill="none">
                  {/* Pillars */}
                  <rect x="20" y="40" width="16" height="184" fill={theme === 'light' ? '#10b981' : '#222938'} stroke="#ffffff" strokeWidth="1.5" />
                  {Array.from({ length: 8 }).map((_, i) => (
                    <rect key={i} x="24" y={50 + i * 20} width="8" height="10" fill="#ffffff" />
                  ))}
                  <rect x="156" y="40" width="16" height="184" fill={theme === 'light' ? '#10b981' : '#222938'} stroke="#ffffff" strokeWidth="1.5" />
                  {Array.from({ length: 8 }).map((_, i) => (
                    <rect key={i} x="160" y={50 + i * 20} width="8" height="10" fill="#ffffff" />
                  ))}
                  {/* Banner */}
                  <rect x="16" y="10" width="160" height="32" rx="4" fill="#0d0e12" stroke="#ffffff" strokeWidth="2" />
                  {/* Checkers */}
                  <rect x="22" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="30" y="22" width="8" height="8" fill="#ffffff" />
                  <rect x="38" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="162" y="14" width="8" height="8" fill="#ffffff" />
                  <rect x="154" y="22" width="8" height="8" fill="#ffffff" />
                  <rect x="146" y="14" width="8" height="8" fill="#ffffff" />
                  <text x="96" y="30" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="2">
                    FINISH
                  </text>
                </svg>
              </div>

              {/* Road Decorations rendering inside translating track */}
              {roadDecorations.map((dec, index) => {
                const decY = getRoadY(parseFloat(dec.x));
                if (dec.type === 'lamp') {
                  return (
                    <div 
                      key={index}
                      style={{ 
                        left: dec.x,
                        bottom: `${decY + 16}px`
                      }} 
                      className="absolute -translate-x-1/2 w-10 h-28 pointer-events-none select-none z-20"
                    >
                      <svg width="40" height="110" viewBox="0 0 40 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M 10 110 L 10 20 Q 10 10 20 10 L 25 10" stroke={theme === 'light' ? '#3e2a18' : '#252c3d'} strokeWidth="2.5" strokeLinecap="round" />
                        <rect x="22" y="8" width="10" height="4" rx="2" fill="#0c0d12" stroke={theme === 'light' ? '#5c3d2e' : '#37435c'} strokeWidth="1" />
                        <polygon points="20,12 3,110 37,110" fill="url(#lamp-light-grad)" style={{ mixBlendMode: 'screen', opacity: theme === 'light' ? 0.05 : 0.15 }} />
                        <circle cx="27" cy="12" r="3.5" fill="#FFE57F" filter="url(#glow-bulb)" />
                      </svg>
                    </div>
                  );
                } else {
                  return (
                    <div 
                      key={index} 
                      style={{ 
                        left: dec.x,
                        bottom: `${decY + 16}px`
                      }} 
                      className="absolute -translate-x-1/2 w-16 h-24 pointer-events-none select-none z-20"
                    >
                      <svg width="60" height="90" viewBox="0 0 60 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="28" y="35" width="4" height="55" fill={theme === 'light' ? '#3e2a18' : '#252c3d'} rx="1" />
                        <rect x="5" y="8" width="50" height="27" rx="5" fill="#0a0b0f" stroke={theme === 'light' ? '#7cc096' : '#4E85BF'} strokeWidth="1.5" filter="url(#glow-sign)" />
                        <text x="30" y="24" fill={theme === 'light' ? '#2d6a4f' : '#89AACC'} fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="1">
                          {dec.label}
                        </text>
                      </svg>
                    </div>
                  );
                }
              })}

              {/* Roadside Warning Signs */}
              {roadsideSigns.map((sign, index) => {
                const signY = getRoadY(parseFloat(sign.x));
                return (
                  <div 
                    key={index}
                    style={{
                      left: sign.x,
                      bottom: `${signY + 16}px`
                    }}
                    className="absolute -translate-x-1/2 w-16 h-20 pointer-events-none select-none z-20"
                  >
                    <svg width="64" height="80" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="30" y="32" width="4" height="48" fill={theme === 'light' ? '#3e2a18' : '#252c3d'} rx="1" />
                      <polygon 
                        points="32,2 2,52 62,52" 
                        fill={theme === 'light' ? '#FFE57F' : '#11141c'} 
                        stroke={theme === 'light' ? '#3e2a18' : '#4E85BF'} 
                        strokeWidth="2.5" 
                      />
                      <path d="M 32 18 L 32 36" stroke={theme === 'light' ? '#b91c1c' : '#89AACC'} strokeWidth="3.5" strokeLinecap="round" />
                      <circle cx="32" cy="44" r="2.5" fill={theme === 'light' ? '#b91c1c' : '#89AACC'} />
                      <rect x="2" y="56" width="60" height="18" rx="3" fill="#0c0d12" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                      <text x="32" y="67" fill="#ffffff" fontSize="5.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                        {sign.label}
                      </text>
                    </svg>
                  </div>
                );
              })}

              {/* Floating Parallax Sky Assets (Birds in Light Mode, Drones in Dark Mode) */}
              {floatingAssets.map((asset, index) => {
                if (asset.type === 'bird' && theme === 'light') {
                  return (
                    <div
                      key={index}
                      style={{
                        left: asset.x,
                        top: asset.y,
                      }}
                      className="absolute w-12 h-8 pointer-events-none select-none z-20"
                    >
                      <svg width="48" height="32" viewBox="0 0 48 32" fill="none" className="text-[#1b4332] opacity-65">
                        <path 
                          d="M 4 16 Q 16 2 24 16 Q 32 2 44 16 Q 32 22 24 18 Q 16 22 4 16 Z" 
                          fill="currentColor"
                          style={{
                            animation: 'bird-flap 0.28s infinite alternate ease-in-out',
                            transformOrigin: '24px 18px'
                          }}
                        />
                      </svg>
                    </div>
                  );
                } else if (asset.type === 'drone' && theme === 'dark') {
                  return (
                    <div
                      key={index}
                      style={{
                        left: asset.x,
                        top: asset.y,
                      }}
                      className="absolute w-14 h-10 pointer-events-none select-none z-20 animate-bounce duration-[3000ms]"
                    >
                      <svg width="56" height="40" viewBox="0 0 56 40" fill="none">
                        <rect x="16" y="14" width="24" height="10" rx="3" fill="#12151f" stroke="#4E85BF" strokeWidth="1.5" />
                        <line x1="16" y1="19" x2="6" y2="10" stroke="#2c354a" strokeWidth="2" />
                        <line x1="40" y1="19" x2="50" y2="10" stroke="#2c354a" strokeWidth="2" />
                        <rect x="2" y="8" width="8" height="2" fill="#89AACC" className="animate-spin" />
                        <rect x="46" y="8" width="8" height="2" fill="#89AACC" className="animate-spin" />
                        <circle cx="22" cy="19" r="1.5" fill="#ef4444" className="animate-pulse" />
                        <circle cx="34" cy="19" r="1.5" fill="#4ade80" />
                      </svg>
                    </div>
                  );
                }
                return null;
              })}

              {/* The Winding Road SVG Layer */}
              <svg 
                width="9000" 
                height="256" 
                viewBox="0 0 9000 256" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="absolute bottom-0 left-0 z-10 pointer-events-none"
              >
                <defs>
                  {/* Road Gradient for Light Mode (Grassy Green / Soil) */}
                  <linearGradient id="road-light-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4bb376" />
                    <stop offset="6%" stopColor="#76c893" />
                    <stop offset="15%" stopColor="#5c3d2e" />
                    <stop offset="100%" stopColor="#2e190e" />
                  </linearGradient>

                  {/* Road Gradient for Dark Mode (Slate Grey / Grid Cyber) */}
                  <linearGradient id="road-dark-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#181d28" />
                    <stop offset="10%" stopColor="#1c2230" />
                    <stop offset="100%" stopColor="#080a0e" />
                  </linearGradient>
                </defs>

                {/* Road surface block */}
                <path 
                  d={roadPathString} 
                  fill={theme === 'light' ? 'url(#road-light-grad)' : 'url(#road-dark-grad)'} 
                  stroke={theme === 'light' ? '#2d6a4f' : '#1f2535'} 
                  strokeWidth="3.5" 
                />

                {/* Road center dashed lines */}
                <path 
                  d={dashedLinePathString} 
                  stroke={theme === 'light' ? '#ffffff' : '#4E85BF'} 
                  strokeWidth="3.2" 
                  strokeDasharray="20 20" 
                  strokeDashoffset={smoothScrollY * 1.8} 
                  fill="none" 
                  opacity="0.45" 
                />
              </svg>

            </div>
          </div>

          {/* Road bottom backdrop (fades bottom area out) */}
          <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-bg via-bg/90 to-transparent pointer-events-none z-20" />

          {/* Interactive Fixed Cyber Scooty Rider (Follows Y elevation & slope tilt) */}
          <div 
            style={{
              left: '25vw',
              bottom: `${48 + roadInfo.height}px`, // elevates scooter matching road profile
              transform: `rotate(${roadInfo.angle}deg)`, // tilts matching road slope
              transformOrigin: '70% 80%',
              zIndex: 35
            }}
            className="fixed pointer-events-none transition-all duration-100 ease-out"
          >
            <CyberScooty scrollVelocity={scrollVelocity} smoothScrollY={smoothScrollY} theme={theme} />
          </div>

          {/* Bottom Cockpit HUD Dashboard (Gauges, Navigation Buttons, Gear, Engine Switch) */}
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 pointer-events-auto select-none flex items-center justify-center">
            <div className="glass bg-surface/85 border border-white/10 rounded-2xl flex items-center gap-2 sm:gap-3.5 px-3 sm:px-4 py-1.5 sm:py-2 shadow-2xl shadow-black/60 w-auto max-w-[95vw] h-[60px] sm:h-[76px] transition-all duration-300">
              
              {/* Prev Button */}
              <button
                onMouseEnter={playHover}
                onClick={handlePrevClick}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/50 hover:bg-stroke/60 hover:scale-105 active:scale-95 flex items-center justify-center text-text-primary transition-all duration-200 cursor-pointer border border-white/10 shrink-0"
                title="Previous Section"
              >
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>

              {/* Left Panel: Circular Speed/RPM Dial */}
              <div className="relative w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 48 48" className="w-full h-full transform -rotate-90">
                  <circle cx="24" cy="24" r="20" stroke="#252d3d" strokeWidth="3" fill="none" opacity="0.3" />
                  <circle 
                    cx="24" cy="24" r="20" 
                    stroke={theme === 'light' ? '#ef4444' : '#4E85BF'} 
                    strokeWidth="3.2" 
                    fill="none"
                    strokeDasharray={2 * Math.PI * 20}
                    strokeDashoffset={2 * Math.PI * 20 * (1 - rpm / 8000)}
                    className="transition-all duration-75 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <span className="text-[10px] sm:text-[12px] font-bold font-mono text-text-primary tabular-nums">{speedMph}</span>
                  <span className="text-[4px] sm:text-[5px] text-muted uppercase font-mono tracking-tight font-semibold mt-0.5">MPH</span>
                </div>
              </div>

              {/* Middle Panel: Glowing Red Cockpit Engine Switch */}
              <button
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  toggleMute();
                }}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#ef233c] to-[#9b2226] border-2 border-zinc-700 shadow-[0_0_12px_rgba(239,35,60,0.3)] flex flex-col items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 relative overflow-hidden group shrink-0"
                title="Ignition Start/Stop"
              >
                {!isMuted && (
                  <span className="absolute inset-0 rounded-full border border-red-400 animate-ping opacity-75" />
                )}
                <span className="text-[4.5px] sm:text-[5.5px] text-zinc-300 font-bold tracking-widest font-mono leading-none">ENG</span>
                <span className="text-[7.5px] sm:text-[9px] text-white font-black tracking-wider font-mono leading-none">START</span>
                <span className="text-[5.5px] sm:text-[7px] text-red-300/80 font-bold tracking-tighter mt-0.5">STOP</span>
              </button>

              {/* Right Panel: Digital LCD Diagnostic LED Panel */}
              <div className="hidden sm:flex border border-[#2d6a4f]/40 bg-[#06140b] rounded px-2.5 py-1 flex-col justify-center leading-normal w-28 h-[46px] font-mono text-[9px] text-[#4ade80] shadow-[inset_0_0_6px_rgba(74,222,128,0.2)] shrink-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-[7.5px] text-[#4ade80]/60">GEAR:</span>
                  <span className="font-bold text-[10px] animate-pulse">[{gear}]</span>
                </div>
                <div className="flex justify-between items-baseline mt-0.5">
                  <span className="text-[7.5px] text-[#4ade80]/60">ODO:</span>
                  <span className="font-semibold text-[9.5px] tabular-nums">{odo}%</span>
                </div>
              </div>

              {/* Next Button */}
              <button
                onMouseEnter={playHover}
                onClick={handleNextClick}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/50 hover:bg-stroke/60 hover:scale-105 active:scale-95 flex items-center justify-center text-text-primary transition-all duration-200 cursor-pointer border border-white/10 shrink-0"
                title="Next Section"
              >
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>

            </div>
          </div>

          {/* Stage Completed Hologram Overlay */}
          {showCelebration && (
            <>
              <ConfettiEffect />
              <div className="fixed top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-auto flex flex-col items-center animate-bounce">
                <div className="glass bg-surface/90 px-8 py-5 rounded-3xl border-2 border-[#10b981] shadow-[0_0_30px_rgba(16,185,129,0.4)] flex flex-col items-center">
                  <span className="text-[9px] text-[#10b981] font-bold tracking-[0.3em] uppercase mb-1">RACE FINISHED</span>
                  <h2 className="text-2xl md:text-3xl font-display italic font-bold text-text-primary text-center">
                    Stage Completed!
                  </h2>
                  <p className="text-[9px] text-muted mt-2 text-center max-w-xs font-mono leading-relaxed">
                    Thank you for riding. Connect with Hariom Ojha below!
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Global SVG Definitions for gradients & filters */}
          <svg className="hidden">
            <defs>
              <linearGradient id="lamp-light-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE57F" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FFE57F" stopOpacity="0.0" />
              </linearGradient>
              <filter id="glow-bulb" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="glow-sign" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
          </svg>

          {/* Interactive Modal sheet for credentials view */}
          <ResumeModal 
            isOpen={isResumeOpen} 
            onClose={() => setIsResumeOpen(false)} 
            playClick={playClick}
            playHover={playHover}
          />

          {/* HUD Status */}
          <div className="fixed bottom-6 right-6 z-40 text-[9px] font-mono text-muted/50 uppercase tracking-[0.25em] pointer-events-none">
            SCROLL TO TRAVEL (TRAVEL PROGRESS: {Math.min(100, Math.max(0, Math.round(progress * 100)))}%)
          </div>

          <style jsx>{`
            @keyframes bird-flap {
              0% {
                transform: scaleY(1);
              }
              100% {
                transform: scaleY(0.4) translateY(-3px);
              }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
