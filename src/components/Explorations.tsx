'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ExplorationItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  rotate: number; // custom angle in degrees
}

const items: ExplorationItem[] = [
  {
    id: "exp-1",
    title: "Cosmic Node Pathways",
    category: "AI Mesh Design",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    rotate: -4
  },
  {
    id: "exp-2",
    title: "Geometric Fluidity",
    category: "3D Rendering",
    imageUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop",
    rotate: 3
  },
  {
    id: "exp-3",
    title: "Minimalist Urbanism",
    category: "Architecture Study",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    rotate: -2
  },
  {
    id: "exp-4",
    title: "Telehealth Portal Mesh",
    category: "UI Wireframing",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    rotate: 5
  },
  {
    id: "exp-5",
    title: "ATS Resume Scoring Flow",
    category: "UX Architecture",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    rotate: -3
  },
  {
    id: "exp-6",
    title: "Responsive Layout Systems",
    category: "CSS Bento Grid mockup",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    rotate: 2
  }
];

export function Explorations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  const [activeImage, setActiveImage] = useState<string | null>(null);

  // GSAP Pinning and Parallax ScrollTrigger
  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    // Pin left content pane
    const pin = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      pin: contentRef.current,
      pinSpacing: false
    });

    // Column 1 Parallax (slow scroll)
    const animCol1 = gsap.fromTo(col1Ref.current,
      { y: 80 },
      {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      }
    );

    // Column 2 Parallax (fast scroll)
    const animCol2 = gsap.fromTo(col2Ref.current,
      { y: 220 },
      {
        y: -280,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      }
    );

    return () => {
      pin.kill();
      animCol1.scrollTrigger?.kill();
      animCol1.kill();
      animCol2.scrollTrigger?.kill();
      animCol2.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[220vh] md:min-h-[280vh] bg-bg z-10 border-t border-stroke"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-stretch justify-between w-full h-full relative">
        
        {/* Left Side: Pinned Text Panel */}
        <div className="w-full md:w-5/12 h-auto md:h-screen flex flex-col justify-start md:justify-center pt-16 md:pt-0 pb-8 md:pb-0 z-10">
          <div ref={contentRef} className="flex flex-col items-start max-w-sm">
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-body mb-3">Explorations</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary tracking-tight mb-6">
              Visual <span className="font-display italic font-normal text-text-primary">playground</span>
            </h2>
            <p className="text-sm text-muted leading-relaxed mb-8">
              A curated collection of web prototypes, structural experiments, and visual wireframes designed to push UI interactions further.
            </p>
            
            {/* Dribbble Button */}
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noreferrer"
              className="relative group rounded-full text-xs font-semibold px-6 py-3 border border-stroke bg-surface hover:border-transparent transition-all duration-300 hover:scale-105"
            >
              <span className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-1px' }} />
              <span className="relative z-10 block bg-surface rounded-full px-1 flex items-center gap-1.5 text-text-primary">
                Follow on Dribbble ↗
              </span>
            </a>
          </div>
        </div>

        {/* Right Side: Parallax Image Columns */}
        <div className="w-full md:w-7/12 relative flex justify-end md:justify-center items-start pb-24 md:pb-0 pt-0 md:pt-16">
          <div className="grid grid-cols-2 gap-6 md:gap-12 lg:gap-16 w-full max-w-[720px]">
            
            {/* Column 1 */}
            <div ref={col1Ref} className="flex flex-col gap-8 md:gap-16">
              {items.filter((_, idx) => idx % 2 === 0).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveImage(item.imageUrl)}
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                  className="aspect-square w-full rounded-2xl border border-stroke bg-surface/30 overflow-hidden cursor-zoom-in hover:scale-105 hover:rotate-0 hover:bg-surface transition-all duration-500 shadow-md group relative"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/40 to-transparent p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] text-muted font-body uppercase tracking-wider block">{item.category}</span>
                    <span className="text-xs font-semibold text-text-primary block mt-0.5">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div ref={col2Ref} className="flex flex-col gap-8 md:gap-16 pt-16 md:pt-36">
              {items.filter((_, idx) => idx % 2 === 1).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveImage(item.imageUrl)}
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                  className="aspect-square w-full rounded-2xl border border-stroke bg-surface/30 overflow-hidden cursor-zoom-in hover:scale-105 hover:rotate-0 hover:bg-surface transition-all duration-500 shadow-md group relative"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/40 to-transparent p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] text-muted font-body uppercase tracking-wider block">{item.category}</span>
                    <span className="text-xs font-semibold text-text-primary block mt-0.5">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            {/* Close trigger */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-muted hover:text-white transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Expandable Image */}
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="max-w-[90vw] max-h-[85vh] overflow-hidden rounded-2xl border border-stroke shadow-2xl relative"
            >
              <img
                src={activeImage}
                alt="Exploration Detail"
                className="max-w-full h-auto object-contain max-h-[80vh] rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
