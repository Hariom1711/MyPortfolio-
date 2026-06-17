'use client';

import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  gifUrl: string;
  liveUrl: string;
  gitUrl?: string;
  tech: string[];
}

const projects: Project[] = [
  {
    id: "healsync",
    title: "HealSync AI",
    tagline: "Healthcare Platform",
    description: "A secure patient management and telehealth portal. Includes automated scheduling, multi-provider calendar sync, and AI-powered clinical summarization.",
    gifUrl: "/healsync.png",
    liveUrl: "https://www.healsyncai.online/",
    gitUrl: "https://github.com/Hariom1711/healsync-ai",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "Redis"]
  },
  {
    id: "aijobsync",
    title: "AIJobSync",
    tagline: "ATS Job Search Engine",
    description: "An ATS-friendly resume diagnostic and generation platform using Grok & OpenAI APIs. Scores compatibility and highlights skills gaps.",
    gifUrl: "/aijobsync.gif",
    liveUrl: "https://www.aijobsync.com/",
    tech: ["Next.js", "Grok API", "OpenAI", "TypeScript", "Tailwind CSS"]
  },
  {
    id: "velorah",
    title: "Velorah Salon",
    tagline: "Customer & Booking Portal",
    description: "A premium wellness and reservation portal. Features dynamic service selection, staff calendar booking, and SMS notifications.",
    gifUrl: "/salon.gif",
    liveUrl: "https://eleven-11-lake.vercel.app/",
    gitUrl: "https://github.com/Hariom1711/Eleven-11",
    tech: ["Vite", "React", "Node.js", "PostgreSQL", "Twilio API"]
  },
  {
    id: "luxehaven",
    title: "LuxeHaven Estates",
    tagline: "Premium Real Estate",
    description: "High-end real estate showcase featuring map search integration, interactive virtual floorplans, and automated booking for viewings.",
    gifUrl: "/realestate.png",
    liveUrl: "https://real-estate-murex-zeta.vercel.app/",
    gitUrl: "https://github.com/Hariom1711/Real-estate",
    tech: ["Next.js", "PostgreSQL", "Google Maps API", "Framer Motion"]
  }
];

interface SelectedWorksProps {
  projectIndex: number;
  playClick: () => void;
  playHover: () => void;
}

export function SelectedWorks({ projectIndex, playClick, playHover }: SelectedWorksProps) {
  const project = projects[projectIndex];
  if (!project) return null;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 md:p-12">
      {/* 3D Glass Showcase Card */}
      <div 
        className="w-full max-w-4xl bg-surface/50 border border-stroke rounded-[32px] p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden backdrop-blur-md select-none preserve-3d shadow-2xl shadow-black/40"
      >
        {/* Left Side: Content & Actions */}
        <div className="w-full md:w-1/2 flex flex-col items-start text-left">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-stroke" />
            <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">
              Project 0{projectIndex + 1}
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display italic text-text-primary leading-none mt-4 mb-2">
            {project.title}
          </h2>
          
          <span className="text-[10px] text-[#89AACC] uppercase tracking-widest font-mono mb-4 block">
            {project.tagline}
          </span>

          <p className="text-sm text-muted leading-relaxed mb-6 max-w-md">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 mb-8">
            {project.tech.map((t) => (
              <span 
                key={t}
                className="text-[9px] font-mono text-muted/80 bg-stroke/40 border border-white/5 px-2.5 py-0.5 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>

          {/* View Live CTA Button & Git Link */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="relative group rounded-full text-xs font-semibold px-6 py-3 bg-transparent text-text-primary hover:scale-105 transition-transform duration-300"
            >
              <span className="absolute rounded-full accent-gradient opacity-100 animate-gradient-shift" style={{ inset: '-1.5px' }} />
              <span className="absolute inset-0 rounded-full bg-surface" />
              <span className="relative z-10 flex items-center gap-1.5 px-2">
                View Live Demo <span className="font-sans text-[10px]">↗</span>
              </span>
            </a>

            {project.gitUrl && (
              <a
                href={project.gitUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                onClick={playClick}
                className="text-xs font-mono text-muted hover:text-text-primary border border-stroke hover:border-text-primary/30 rounded-full px-5 py-2.5 bg-bg/20 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                </svg>
                Repository ↗
              </a>
            )}
          </div>
        </div>

        {/* Right Side: Floating Visual Preview */}
        <div className="w-full md:w-1/2 relative aspect-video md:aspect-auto md:h-[280px] rounded-2xl border border-stroke overflow-hidden group/img bg-bg shrink-0 shadow-md">
          {/* Loop Preview Asset */}
          <img
            src={project.gifUrl}
            alt={project.title}
            className="w-full h-full object-cover opacity-60 group-hover/img:scale-105 transition-transform duration-700 pointer-events-none"
          />

          {/* Halftone dot shade */}
          <div 
            className="absolute inset-0 opacity-15 mix-blend-multiply pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #000 1.5px, transparent 1.5px)',
              backgroundSize: '4px 4px'
            }}
          />

          {/* Border glass layer */}
          <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
