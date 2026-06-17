'use client';

interface AboutSkillsProps {
  playClick: () => void;
  playHover: () => void;
}

const skills = [
  { name: "Next.js 15", category: "Frontend" },
  { name: "React 19", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "Socket.io", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis Cache", category: "Database" },
  { name: "GSAP Motion", category: "Creative" },
  { name: "Framer Motion", category: "Creative" },
  { name: "Three.js WebGL", category: "Creative" }
];

export function AboutSkills({ playClick, playHover }: AboutSkillsProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 md:p-12">
      {/* 3D Glass Card Container */}
      <div 
        className="w-full max-w-4xl bg-surface/50 border border-stroke rounded-[32px] p-6 md:p-10 flex flex-col md:flex-row items-stretch gap-8 md:gap-12 relative overflow-hidden backdrop-blur-md select-none preserve-3d shadow-2xl shadow-black/40"
      >
        {/* Left Side: About Me details */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center text-left">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-stroke" />
            <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">Profile</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display italic text-text-primary leading-tight mt-4 mb-4">
            AI Systems & Web Engineer
          </h2>
          
          <p className="text-sm text-muted leading-relaxed max-w-md">
            I engineer fast, interactive, and responsive web products. My background combines enterprise database structures (Mindcom Group) with freelance creative UI/UX environments. I focus on bringing systems to life through high-fidelity visual motion, WebGL tunnels, and seamless API integrations.
          </p>
        </div>

        {/* Right Side: Interactive Skills Grid */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
          <span className="text-[10px] text-[#89AACC] uppercase tracking-widest font-mono mb-4 block">
            Core stack & capabilities
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {skills.map((skill) => (
              <div
                key={skill.name}
                onMouseEnter={playHover}
                className="p-3 bg-bg/40 border border-stroke hover:border-[#89AACC]/60 rounded-xl transition-all duration-300 group cursor-default hover:-translate-y-0.5"
              >
                <span className="text-xs font-semibold text-text-primary group-hover:text-white block">
                  {skill.name}
                </span>
                <span className="text-[9px] text-muted uppercase tracking-wider font-mono mt-0.5 block">
                  {skill.category}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
