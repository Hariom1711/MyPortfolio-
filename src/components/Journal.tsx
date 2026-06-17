'use client';

import { motion } from 'framer-motion';

interface JournalEntry {
  id: string;
  title: string;
  readTime: string;
  date: string;
  imageUrl: string;
}

const entries: JournalEntry[] = [
  {
    id: "hrms-case-study",
    title: "Case Study: Engineering Mindcom HRMS Platform (Internal SaaS)",
    readTime: "6 min read",
    date: "Oct 2025",
    imageUrl: "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif"
  },
  {
    id: "ecommerce-case-study",
    title: "Case Study: Scaling Mindcom E-Commerce Engine (Internal System)",
    readTime: "8 min read",
    date: "Jun 2025",
    imageUrl: "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif"
  },
  {
    id: "nextjs-architecting",
    title: "Architecting Scale: Next.js 15, Turbopack, and Rendering Strategy",
    readTime: "4 min read",
    date: "Jan 2026",
    imageUrl: "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif"
  },
  {
    id: "realtime-ai-agents",
    title: "Building Realtime AI Agent Orchestration with Next.js HMR",
    readTime: "5 min read",
    date: "Dec 2025",
    imageUrl: "https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif"
  }
];

interface JournalProps {
  playClick: () => void;
  playHover: () => void;
}

export function Journal({ playClick, playHover }: JournalProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 md:p-12">
      {/* 3D Glass Panel Container */}
      <div 
        className="w-full max-w-4xl bg-surface/50 border border-stroke rounded-[32px] p-6 md:p-10 flex flex-col justify-start relative overflow-hidden backdrop-blur-md select-none preserve-3d shadow-2xl shadow-black/40"
      >
        {/* Header */}
        <div className="flex justify-between items-end mb-8 md:mb-10 text-left">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-px bg-stroke" />
              <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">Journal</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display italic text-text-primary leading-none">
              Recent <span className="font-semibold text-text-primary">thoughts</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-2">
              Diving deep into code architectures, case studies, and modern engineering practices.
            </p>
          </div>

          {/* Desktop Only github target link */}
          <a
            href="https://github.com/Hariom1711"
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-stroke px-4 py-2.5 text-[10px] text-text-primary hover:bg-stroke/40 transition-all duration-300 cursor-pointer group"
          >
            <span>View GitHub thoughts</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        {/* Entries list with hover triggers */}
        <div className="flex flex-col gap-3.5">
          {entries.map((entry) => (
            <a
              key={entry.id}
              href="https://github.com/Hariom1711"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="flex items-center gap-4 p-3 bg-surface/30 hover:bg-surface border border-stroke rounded-[24px] sm:rounded-full transition-all duration-300 group cursor-pointer"
            >
              {/* Image Circle */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 border border-stroke bg-bg">
                <img
                  src={entry.imageUrl}
                  alt={entry.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Title & metadata */}
              <div className="flex-grow flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1 sm:px-2 text-left">
                <h3 className="text-xs sm:text-sm font-semibold text-text-primary group-hover:text-white transition-colors duration-300 line-clamp-1">
                  {entry.title}
                </h3>
                <div className="flex items-center gap-2.5 shrink-0 text-[9px] sm:text-xs text-muted">
                  <span>{entry.readTime}</span>
                  <div className="w-1 h-1 bg-stroke rounded-full" />
                  <span>{entry.date}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
