'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  playClick: () => void;
  playHover: () => void;
}

export function ResumeModal({ isOpen, onClose, playClick, playHover }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto cursor-zoom-out"
        >
          {/* Resume Container Sheet */}
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()} // prevent close on inner click
            className="w-full max-w-4xl bg-surface/90 border border-stroke rounded-[32px] p-6 md:p-10 select-none overflow-y-auto max-h-[90vh] shadow-2xl relative cursor-default text-left flex flex-col gap-8"
          >
            {/* Header row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-stroke">
              <div>
                <h2 className="text-3xl md:text-5xl font-display italic text-text-primary leading-none">
                  Hariom Ojha
                </h2>
                <span className="text-xs text-[#89AACC] uppercase tracking-widest font-mono mt-2 block">
                  Full Stack Developer & AI Systems Architect
                </span>
              </div>
              
              <div className="flex gap-3 shrink-0">
                {/* View PDF ↗ */}
                <a
                  href="/Resume_Hariom_Ojha.pdf"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="px-4 py-2.5 rounded-full border border-stroke text-xs text-muted hover:text-text-primary hover:bg-stroke/40 transition-colors duration-300 cursor-pointer flex items-center gap-1.5"
                >
                  View PDF <span className="text-[10px]">↗</span>
                </a>

                {/* Download Local PDF Link */}
                <a
                  href="/Resume_Hariom_Ojha.pdf"
                  download="Resume_Hariom_Ojha.pdf"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="relative group rounded-full text-xs font-semibold px-5 py-2.5 bg-transparent text-text-primary hover:scale-105 transition-transform duration-300"
                >
                  <span className="absolute rounded-full accent-gradient opacity-100 animate-gradient-shift" style={{ inset: '-1.5px' }} />
                  <span className="absolute inset-0 rounded-full bg-surface" />
                  <span className="relative z-10 flex items-center gap-1.5">
                    Download PDF <span className="font-sans text-[10px]">↓</span>
                  </span>
                </a>

                {/* Close Button */}
                <button
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-full border border-stroke text-xs text-muted hover:text-text-primary hover:bg-stroke/40 transition-colors duration-300 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Resume Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-sm leading-relaxed text-muted">
              
              {/* Left Column: Experience & Projects */}
              <div className="md:col-span-7 flex flex-col gap-6">
                
                {/* Profile Summary */}
                <div>
                  <h3 className="text-xs text-[#89AACC] font-mono uppercase tracking-widest mb-3 border-b border-stroke/50 pb-1">
                    Summary
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Innovative Full Stack Developer and SaaS & AI Systems Architect specializing in engineering high-performance SaaS applications and AI-integrated products. Expert in Next.js and TypeScript with a focus on solving complex user problems through automated workflows and scalable cloud architecture.
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="text-xs text-[#89AACC] font-mono uppercase tracking-widest mb-4 border-b border-stroke/50 pb-1">
                    Professional Experience
                  </h3>
                  
                  <div className="flex flex-col gap-5">
                    {/* Freelance */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-sm font-semibold text-text-primary">Full-Stack Developer</h4>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted/80">April 2025 – Present</span>
                      </div>
                      <span className="text-xs font-mono text-[#89AACC] block">Freelance</span>
                      <ul className="list-disc pl-4 text-xs flex flex-col gap-1 mt-1 text-muted/90">
                        <li>Shipped high-performance SaaS platforms including AIJobSync (AI career optimizer using Grok/OpenAI APIs) and EduStream LMS (React 19 & Socket.io learning portal).</li>
                        <li>Developed secure payment systems (Razorpay/Stripe), custom RBAC systems, and database models (PostgreSQL, MongoDB, Prisma ORM).</li>
                        <li>Optimized application performance and page load times by 40% using Next.js App Router, caching, and Redis indexing.</li>
                      </ul>
                    </div>

                    {/* Mindcom */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-sm font-semibold text-text-primary">Full-Stack Developer</h4>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted/80">April 2023 – March 2025</span>
                      </div>
                      <span className="text-xs font-mono text-[#89AACC] block">Mindcom Consulting Pvt Ltd</span>
                      <ul className="list-disc pl-4 text-xs flex flex-col gap-1 mt-1 text-muted/90">
                        <li>Engineered interactive SaaS features for HRMS platforms using React.js and Redux, boosting user engagement by 35%.</li>
                        <li>Optimized complex data workflows and MongoDB queries, achieving a 20% reduction in response times for administrative dashboards.</li>
                        <li>Collaborated on full-stack integration ensuring seamless data flow between Next.js frontends and Node.js backends.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Skills, Education, Contact */}
              <div className="md:col-span-5 flex flex-col gap-6">
                
                {/* Tech Stacks */}
                <div>
                  <h3 className="text-xs text-[#89AACC] font-mono uppercase tracking-widest mb-3 border-b border-stroke/50 pb-1">
                    Technical Skills
                  </h3>
                  <div className="flex flex-col gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-muted/80 block mb-1">Core Frameworks</span>
                      <div className="flex flex-wrap gap-1">
                        {["Next.js", "React 19", "TypeScript", "JavaScript", "Redux"].map(t => (
                          <span key={t} className="text-[10px] font-mono bg-stroke/40 border border-white/5 px-2 py-0.5 rounded-md text-text-primary">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-muted/80 block mb-1">SaaS & Backend</span>
                      <div className="flex flex-wrap gap-1">
                        {["Node.js", "Express.js", "RESTful APIs", "Microservices"].map(t => (
                          <span key={t} className="text-[10px] font-mono bg-stroke/40 border border-white/5 px-2 py-0.5 rounded-md text-text-primary">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-muted/80 block mb-1">AI Integration</span>
                      <div className="flex flex-wrap gap-1">
                        {["Grok API", "OpenAI API", "Prompt Engineering", "Conditional Logic"].map(t => (
                          <span key={t} className="text-[10px] font-mono bg-stroke/40 border border-white/5 px-2 py-0.5 rounded-md text-text-primary">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-muted/80 block mb-1">Database & Cache</span>
                      <div className="flex flex-wrap gap-1">
                        {["MongoDB", "PostgreSQL", "Redis", "Prisma ORM"].map(t => (
                          <span key={t} className="text-[10px] font-mono bg-stroke/40 border border-white/5 px-2 py-0.5 rounded-md text-text-primary">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-muted/80 block mb-1">Dev & Deployment</span>
                      <div className="flex flex-wrap gap-1">
                        {["GitHub", "GitLab", "Vercel", "Netlify", "Docker", "AWS (S3/CloudFront)"].map(t => (
                          <span key={t} className="text-[10px] font-mono bg-stroke/40 border border-white/5 px-2 py-0.5 rounded-md text-text-primary">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-xs text-[#89AACC] font-mono uppercase tracking-widest mb-3 border-b border-stroke/50 pb-1">
                    Education
                  </h3>
                  <div className="flex flex-col gap-3 text-xs">
                    <div className="flex flex-col">
                      <span className="font-semibold text-text-primary">Bachelor of Computer Application (BCA)</span>
                      <span className="text-muted/80 font-mono text-[10px] uppercase">IGNOU</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-text-primary">Full-Stack Web Development</span>
                      <span className="text-muted/80 font-mono text-[10px] uppercase">Masai School</span>
                    </div>
                  </div>
                </div>

                {/* Contacts & Links */}
                <div>
                  <h3 className="text-xs text-[#89AACC] font-mono uppercase tracking-widest mb-3 border-b border-stroke/50 pb-1">
                    Contact & Links
                  </h3>
                  <div className="flex flex-col gap-2 text-xs font-mono text-muted">
                    <div className="flex justify-between border-b border-stroke/30 pb-1.5">
                      <span>Email</span>
                      <a href="mailto:om.hariomojha@gmail.com" className="text-text-primary hover:text-[#89AACC] transition-colors">om.hariomojha@gmail.com</a>
                    </div>
                    <div className="flex justify-between border-b border-stroke/30 pb-1.5">
                      <span>Mobile</span>
                      <a href="tel:8115620702" className="text-text-primary hover:text-[#89AACC] transition-colors">+91 8115620702</a>
                    </div>
                    <div className="flex justify-between border-b border-stroke/30 pb-1.5">
                      <span>GitHub</span>
                      <a href="https://github.com/Hariom1711" target="_blank" rel="noreferrer" className="text-text-primary hover:text-[#89AACC] transition-colors">github.com/Hariom1711</a>
                    </div>
                    <div className="flex justify-between pb-1.5">
                      <span>LinkedIn</span>
                      <a href="https://www.linkedin.com/in/hariom-ojha/" target="_blank" rel="noreferrer" className="text-text-primary hover:text-[#89AACC] transition-colors">linkedin.com/in/hariom-ojha</a>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
