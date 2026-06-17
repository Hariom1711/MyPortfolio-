'use client';

interface CyberSkylineProps {
  currentX: number; // in vw (ranges 0 to 800)
  theme: 'dark' | 'light';
  skyStyle?: React.CSSProperties;
}

export function CyberSkyline({ currentX, theme, skyStyle }: CyberSkylineProps) {
  // Layer translations
  const x1 = -currentX * 0.12;  // Far Layer
  const x2 = -currentX * 0.24;  // Mid Layer
  const x3 = -currentX * 0.40;  // Near Layer

  if (theme === 'light') {
    return (
      <div 
        style={skyStyle}
        className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden -z-30 select-none transition-colors duration-500 ease-out"
      >
        
        {/* Drifting Clouds (Slow continuous animation via CSS keyframes) */}
        <div className="absolute top-16 left-0 w-[4000px] h-32 flex gap-48 opacity-50 animate-clouds">
          {Array.from({ length: 12 }).map((_, i) => (
            <svg key={i} width="100" height="50" viewBox="0 0 100 50" fill="#ffffff" className="shrink-0">
              <path d="M 20 38 A 12 12 0 0 1 32 12 A 18 18 0 0 1 64 12 A 12 12 0 0 1 76 32 A 10 10 0 0 1 86 38 Z" />
            </svg>
          ))}
        </div>

        {/* ================= LIGHT MODE LAYER 1: FAR HILLS (0.12x speed) ================= */}
        <div 
          style={{ transform: `translate3d(${x1}vw, 0, 0)` }}
          className="absolute bottom-16 left-0 h-[200px] w-[1200vw] flex items-end transition-transform duration-100 ease-out"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <svg 
              key={i} 
              style={{ left: `${i * 150}vw` }} 
              className="absolute bottom-0 w-[150vw] h-[150px]" 
              viewBox="0 0 1000 100" 
              preserveAspectRatio="none"
            >
              <path d="M 0 100 Q 250 20 500 100 T 1000 100 L 1000 100 L 0 100 Z" fill="#9cd9a8" opacity="0.45" />
            </svg>
          ))}
        </div>

        {/* ================= LIGHT MODE LAYER 2: MID HILLS WITH TREES (0.24x speed) ================= */}
        <div 
          style={{ transform: `translate3d(${x2}vw, 0, 0)` }}
          className="absolute bottom-16 left-0 h-[140px] w-[1200vw] flex items-end transition-transform duration-100 ease-out"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <div 
              key={i} 
              style={{ left: `${i * 150}vw` }} 
              className="absolute bottom-0 w-[150vw] h-[120px]"
            >
              <svg 
                className="w-full h-full" 
                viewBox="0 0 1000 100" 
                preserveAspectRatio="none"
              >
                <path d="M 0 100 Q 150 40 300 100 T 600 100 T 900 100 T 1000 100 Z" fill="#7cc096" opacity="0.6" />
              </svg>
              {/* Stand-alone Pine Tree vectors on hilltops */}
              <svg className="absolute left-[15%] bottom-[42px] w-6 h-8 text-[#2d6a4f]" viewBox="0 0 20 30" fill="currentColor">
                <polygon points="10,0 2,15 18,15" />
                <polygon points="10,8 4,22 16,22" />
                <rect x="9" y="22" width="2" height="8" fill="#5c3d2e" />
              </svg>
              <svg className="absolute left-[45%] bottom-[38px] w-5 h-7 text-[#1b4332]" viewBox="0 0 20 30" fill="currentColor">
                <polygon points="10,0 3,14 17,14" />
                <polygon points="10,7 5,20 15,20" />
                <rect x="9" y="20" width="2" height="10" fill="#5c3d2e" />
              </svg>
              <svg className="absolute left-[75%] bottom-[45px] w-6 h-8 text-[#2d6a4f]" viewBox="0 0 20 30" fill="currentColor">
                <polygon points="10,0 2,15 18,15" />
                <polygon points="10,8 4,22 16,22" />
                <rect x="9" y="22" width="2" height="8" fill="#5c3d2e" />
              </svg>
            </div>
          ))}
        </div>

        {/* ================= LIGHT MODE LAYER 3: NEAR HILLS & FENCES (0.40x speed) ================= */}
        <div 
          style={{ transform: `translate3d(${x3}vw, 0, 0)` }}
          className="absolute bottom-16 left-0 h-[80px] w-[1200vw] flex items-end transition-transform duration-100 ease-out"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <div 
              key={i} 
              style={{ left: `${i * 150}vw` }} 
              className="absolute bottom-0 w-[150vw] h-[80px]"
            >
              <svg 
                className="w-full h-full" 
                viewBox="0 0 1000 100" 
                preserveAspectRatio="none"
              >
                <path d="M 0 100 Q 200 50 400 100 T 800 100 T 1000 100 Z" fill="#52a275" opacity="0.8" />
              </svg>
              {/* Retro Wooden Post Fences */}
              <svg className="absolute left-[25%] bottom-[25px] w-4 h-6 text-[#704f37]" viewBox="0 0 10 20" fill="currentColor">
                <rect x="4" y="0" width="2" height="20" />
                <rect x="1" y="5" width="8" height="2" />
                <rect x="1" y="11" width="8" height="2" />
              </svg>
              <svg className="absolute left-[65%] bottom-[22px] w-4 h-6 text-[#704f37]" viewBox="0 0 10 20" fill="currentColor">
                <rect x="4" y="0" width="2" height="20" />
                <rect x="1" y="5" width="8" height="2" />
                <rect x="1" y="11" width="8" height="2" />
              </svg>
            </div>
          ))}
        </div>

      </div>
    );
  }

  // Dark Mode cyberpunk city (as originally designed)
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden -z-30 select-none">
      
      {/* ================= LAYER 1: FAR BACKGROUND (0.12x speed) ================= */}
      <div 
        style={{ transform: `translate3d(${x1}vw, 0, 0)` }}
        className="absolute bottom-16 left-0 h-[220px] w-[1200vw] flex items-end opacity-20 transition-transform duration-100 ease-out"
      >
        {/* Giant Cybernetic Moon / Ring */}
        <div className="absolute left-[80vw] bottom-10 w-44 h-44 rounded-full border border-white/5 bg-radial-gradient flex items-center justify-center">
          <div className="w-[170px] h-[170px] rounded-full border border-[#89AACC]/10 bg-transparent flex items-center justify-center">
            <div className="w-[160px] h-[160px] rounded-full border-2 border-dashed border-[#89AACC]/5 animate-[spin_120s_linear_infinite]" />
          </div>
        </div>

        {/* Far Skyscrapers */}
        <svg className="absolute left-[10vw]" width="140" height="200" viewBox="0 0 140 200" fill="none">
          <path d="M 10 200 L 10 60 L 50 20 L 90 60 L 90 200 Z" fill="#0d1017" stroke="#1b2230" strokeWidth="1" />
          <path d="M 90 200 L 90 90 L 130 90 L 130 200 Z" fill="#090b10" stroke="#121721" strokeWidth="1" />
        </svg>

        <svg className="absolute left-[190vw]" width="100" height="170" viewBox="0 0 100 170" fill="none">
          <path d="M 0 170 L 0 50 L 50 10 L 100 50 L 100 170 Z" fill="#0d1017" stroke="#1b2230" strokeWidth="1" />
        </svg>

        <svg className="absolute left-[330vw]" width="180" height="230" viewBox="0 0 180 230" fill="none">
          <path d="M 20 230 L 20 80 Q 50 40 90 40 Q 130 40 160 80 L 160 230 Z" fill="#090b10" stroke="#1b2230" strokeWidth="1" />
        </svg>

        <svg className="absolute left-[520vw]" width="120" height="190" viewBox="0 0 120 190" fill="none">
          <path d="M 10 190 L 10 70 L 60 30 L 110 70 L 110 190 Z" fill="#0d1017" stroke="#1b2230" strokeWidth="1" />
        </svg>

        <svg className="absolute left-[700vw]" width="160" height="210" viewBox="0 0 160 210" fill="none">
          <path d="M 0 210 L 0 90 L 80 40 L 160 90 L 160 210 Z" fill="#090b10" stroke="#121721" strokeWidth="1" />
        </svg>

        <svg className="absolute left-[880vw]" width="140" height="240" viewBox="0 0 140 240" fill="none">
          <path d="M 20 240 L 20 70 L 70 30 L 120 70 L 120 240 Z" fill="#0d1017" stroke="#1b2230" strokeWidth="1" />
        </svg>
      </div>

      {/* ================= LAYER 2: MID BACKGROUND (0.24x speed) ================= */}
      <div 
        style={{ transform: `translate3d(${x2}vw, 0, 0)` }}
        className="absolute bottom-16 left-0 h-[170px] w-[1200vw] flex items-end opacity-45 transition-transform duration-100 ease-out"
      >
        {/* Tower 1 */}
        <div className="absolute left-[40vw] bottom-0 flex flex-col items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500/80 filter blur-[1px] animate-ping duration-1000 mb-[-3px]" />
          <svg width="70" height="130" viewBox="0 0 70 130" fill="none">
            <path d="M 5 130 L 5 25 L 35 5 L 65 25 L 65 130 Z" fill="#12151f" stroke="#2a3247" strokeWidth="1.5" />
            <rect x="15" y="35" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.3" />
            <rect x="27" y="35" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.3" />
            <rect x="39" y="35" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.3" />
            <rect x="49" y="35" width="6" height="6" rx="1" fill="#89AACC" opacity="0.5" />
            <rect x="15" y="55" width="6" height="6" rx="1" fill="#89AACC" opacity="0.5" />
            <rect x="27" y="55" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.3" />
            <rect x="39" y="55" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.3" />
            <rect x="49" y="55" width="6" height="6" rx="1" fill="#4E85BF" opacity="0.1" />
          </svg>
        </div>

        {/* Server Block Tower */}
        <div className="absolute left-[160vw] bottom-0">
          <svg width="100" height="150" viewBox="0 0 100 150" fill="none">
            <rect x="10" y="20" width="80" height="130" rx="8" fill="#12151f" stroke="#4E85BF" strokeWidth="1.5" />
            <path d="M 20 40 L 80 40" stroke="#89AACC" strokeWidth="2" opacity="0.4" />
            <path d="M 20 60 L 80 60" stroke="#4E85BF" strokeWidth="2" opacity="0.4" />
            <path d="M 20 80 L 80 80" stroke="#89AACC" strokeWidth="2" opacity="0.4" />
            <path d="M 20 100 L 80 100" stroke="#4E85BF" strokeWidth="2" opacity="0.4" />
            <path d="M 20 120 L 80 120" stroke="#89AACC" strokeWidth="2" opacity="0.4" />
            <circle cx="25" cy="40" r="1.5" fill="#4ade80" />
            <circle cx="25" cy="80" r="1.5" fill="#4ade80" />
            <circle cx="25" cy="120" r="1.5" fill="#4ade80" />
          </svg>
        </div>

        {/* Diagonal Truss Tower */}
        <svg className="absolute left-[290vw]" width="60" height="160" viewBox="0 0 60 160" fill="none">
          <path d="M 5 160 L 25 10 L 35 10 L 55 160 Z" fill="#12151f" stroke="#2a3247" strokeWidth="1.5" />
          <path d="M 5 160 L 55 100 M 55 160 L 5 100 M 5 100 L 55 40 M 55 100 L 5 40" stroke="#2a3247" strokeWidth="1" />
          <circle cx="30" cy="10" r="2" fill="#ef4444" className="animate-pulse" />
        </svg>

        {/* Twin Cyber-Pillars */}
        <div className="absolute left-[440vw] bottom-0 flex gap-4">
          <svg width="40" height="140" viewBox="0 0 40 140" fill="none">
            <rect x="5" y="10" width="30" height="130" rx="3" fill="#0f1118" stroke="#1d2230" strokeWidth="1" />
            <line x1="20" y1="10" x2="20" y2="140" stroke="#89AACC" strokeWidth="1" strokeDasharray="3 6" opacity="0.4" />
          </svg>
          <svg width="40" height="110" viewBox="0 0 40 110" fill="none">
            <rect x="5" y="10" width="30" height="100" rx="3" fill="#0f1118" stroke="#1d2230" strokeWidth="1" />
            <line x1="20" y1="10" x2="20" y2="110" stroke="#4E85BF" strokeWidth="1" strokeDasharray="3 6" opacity="0.4" />
          </svg>
        </div>

        {/* Dome Lab */}
        <div className="absolute left-[620vw] bottom-0">
          <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
            <path d="M 10 90 A 50 50 0 0 1 110 90 Z" fill="#12151f" stroke="#2a3247" strokeWidth="1.5" />
            <path d="M 30 90 A 30 30 0 0 1 90 90 Z" fill="#0d0e13" stroke="#4E85BF" strokeWidth="1" opacity="0.4" />
          </svg>
        </div>

        {/* Transmission Tower */}
        <div className="absolute left-[810vw] bottom-0 flex flex-col items-center">
          <div className="w-2 h-2 rounded-full bg-red-500/95 animate-ping duration-700 mb-[-4px] z-10" />
          <svg width="80" height="150" viewBox="0 0 80 150" fill="none">
            <path d="M 10 150 L 36 10 L 44 10 L 70 150 M 20 100 L 60 100 M 26 70 L 54 70 M 32 40 L 48 40" stroke="#2c354a" strokeWidth="1.5" />
            <path d="M 10 150 L 40 100 L 70 150 M 20 100 L 40 70 L 60 100 M 26 70 L 40 40 L 54 70" stroke="#2c354a" strokeWidth="1" />
            <path d="M 28 40 A 12 12 0 0 1 52 40" stroke="#89AACC" strokeWidth="2.5" fill="none" />
            <line x1="40" y1="40" x2="40" y2="28" stroke="#89AACC" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      {/* ================= LAYER 3: NEAR BACKGROUND (0.40x speed) ================= */}
      <div 
        style={{ transform: `translate3d(${x3}vw, 0, 0)` }}
        className="absolute bottom-16 left-0 h-[100px] w-[1200vw] flex items-end opacity-75 transition-transform duration-100 ease-out"
      >
        {/* Sky-bridge */}
        <div className="absolute left-[380vw] bottom-10 w-[120vw] h-[10px] border-t border-b border-[#2a3247]/60 bg-[#12151f]/40 flex items-center justify-between">
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#4E85BF]/40 to-transparent animate-pulse" />
        </div>

        {/* Industrial Pipes */}
        <svg className="absolute left-[110vw]" width="90" height="70" viewBox="0 0 90 70" fill="none">
          <rect x="10" y="30" width="70" height="40" rx="4" fill="#181d2a" stroke="#37435c" strokeWidth="1.5" />
          <line x1="0" y1="40" x2="90" y2="40" stroke="#4E85BF" strokeWidth="2.5" opacity="0.7" />
          <line x1="0" y1="50" x2="90" y2="50" stroke="#252d3d" strokeWidth="2" />
        </svg>

        {/* Power pole */}
        <svg className="absolute left-[520vw]" width="40" height="110" viewBox="0 0 40 110" fill="none">
          <line x1="20" y1="110" x2="20" y2="20" stroke="#37435c" strokeWidth="2" />
          <line x1="5" y1="35" x2="35" y2="35" stroke="#37435c" strokeWidth="1.5" />
          <line x1="2" y1="60" x2="38" y2="60" stroke="#37435c" strokeWidth="1.5" />
          <circle cx="5" cy="38" r="2.5" fill="#181d2a" stroke="#37435c" strokeWidth="1" />
          <circle cx="35" cy="38" r="2.5" fill="#181d2a" stroke="#37435c" strokeWidth="1" />
          <circle cx="2" cy="63" r="2.5" fill="#181d2a" stroke="#37435c" strokeWidth="1" />
          <circle cx="38" cy="63" r="2.5" fill="#181d2a" stroke="#37435c" strokeWidth="1" />
          <path d="M 5 35 Q 20 45 35 35" stroke="#252d3d" strokeWidth="1" fill="none" />
        </svg>

        {/* Communication Array */}
        <svg className="absolute left-[720vw]" width="80" height="90" viewBox="0 0 80 90" fill="none">
          <line x1="40" y1="90" x2="40" y2="30" stroke="#37435c" strokeWidth="2" />
          <circle cx="40" cy="30" r="10" stroke="#89AACC" strokeWidth="1.5" fill="#12151f" />
          <line x1="20" y1="90" x2="20" y2="50" stroke="#37435c" strokeWidth="1.5" />
          <path d="M 12 50 A 8 8 0 0 1 28 50" stroke="#4E85BF" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

    </div>
  );
}
