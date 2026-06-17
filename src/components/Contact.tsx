'use client';

import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { gsap } from 'gsap';

interface ContactProps {
  playClick: () => void;
  playHover: () => void;
}

const domains = ["AI Integration", "Full Stack SaaS", "Booking Engine", "Creative Website"];
const budgets = ["₹15k-₹30k", "₹30k-₹60k", "₹60k-₹100k", "Custom Work"];
const timelines = ["1 Month", "2 Months", "3+ Months"];

export function Contact({ playClick, playHover }: ContactProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Scoping Console State
  const [selectedDomain, setSelectedDomain] = useState("AI Integration");
  const [selectedBudget, setSelectedBudget] = useState("₹30k-₹60k");
  const [selectedTimeline, setSelectedTimeline] = useState("2 Months");

  // Real-time Scoped calculations
  const [estimatedHours, setEstimatedHours] = useState(120);
  const [techSuggestion, setTechSuggestion] = useState("");
  const [scopeScope, setScopeScope] = useState("");

  useEffect(() => {
    // Hours Calc
    let baseHours = 80;
    if (selectedDomain === "Full Stack SaaS") baseHours = 160;
    else if (selectedDomain === "Booking Engine") baseHours = 120;
    else if (selectedDomain === "Creative Website") baseHours = 70;

    let mult = 1.0;
    if (selectedTimeline === "2 Months") mult = 1.25;
    else if (selectedTimeline === "3+ Months") mult = 1.5;

    setEstimatedHours(Math.round(baseHours * mult));

    // Tech Suggestions
    if (selectedDomain === "AI Integration") {
      setTechSuggestion("Next.js, OpenAI, Grok API, Python");
    } else if (selectedDomain === "Full Stack SaaS") {
      setTechSuggestion("Next.js, PostgreSQL, Redis, Node.js");
    } else if (selectedDomain === "Booking Engine") {
      setTechSuggestion("React, Node.js, Twilio API, PostgreSQL");
    } else {
      setTechSuggestion("Vite, Three.js, GSAP, Framer Motion");
    }

    // Scope Scope Scale
    if (selectedBudget === "₹15k-₹30k") {
      setScopeScope("Core MVP Prototype / Single Page App");
    } else if (selectedBudget === "₹30k-₹60k") {
      setScopeScope("Full SaaS Dashboard / E-Commerce MVP");
    } else if (selectedBudget === "₹60k-₹100k") {
      setScopeScope("Production SaaS + Secure DB + Live Sync");
    } else {
      setScopeScope("Custom Scope (Let's connect via Mail / Phone)");
    }
  }, [selectedDomain, selectedBudget, selectedTimeline]);

  // Background Video Setup (Flipped)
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

  // GSAP Marquee
  useEffect(() => {
    if (!marqueeRef.current) return;

    const anim = gsap.to(marqueeRef.current, {
      xPercent: -50,
      ease: "none",
      duration: 35,
      repeat: -1
    });

    return () => {
      anim.kill();
    };
  }, []);

  // Scope email link drafter
  const mailtoLink = `mailto:om.hariomojha@gmail.com?subject=Project Scope Proposal&body=Hi Hariom,%0D%0A%0D%0AI have scoped a project proposal using your interactive developer console:%0D%0A%0D%0A* Project Domain: ${selectedDomain}%0D%0A* Budget Scale: ${selectedBudget}%0D%0A* Target Timeline: ${selectedTimeline}%0D%0A* Estimated Hours: ~${estimatedHours} hrs%0D%0A* Tech Suggestion: ${techSuggestion}%0D%0A* Target Scope: ${scopeScope}%0D%0A%0D%0APlease let me know your availability to discuss this project.%0D%0A%0D%0A`;

  return (
    <div className="w-full h-full flex flex-col justify-between items-center relative select-none">
      {/* Loop background video */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden bg-bg rounded-[32px]">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-75"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Scoping Console Content */}
      <div className="flex-grow flex flex-col justify-center items-stretch px-6 pt-10 md:pt-14 pb-6 w-full z-10 text-left">
        
        {/* Title & Direct Contact */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 border-b border-stroke/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-stroke" />
            <span className="text-[10px] text-[#89AACC] uppercase tracking-[0.2em] font-mono">Scope Console</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-muted/80">
            <span>Direct Email:</span>
            <a 
              href="mailto:om.hariomojha@gmail.com" 
              onMouseEnter={playHover}
              onClick={playClick}
              className="text-text-primary hover:text-[#89AACC] hover:border-[#89AACC] border border-stroke rounded-full px-3 py-1 bg-surface/40 backdrop-blur-sm transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm shadow-black/10"
            >
              <svg className="w-3.5 h-3.5 text-[#89AACC]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.25a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5M21.75 6.25v11.5a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5V6.25m19.5 0L12 13.75 2.25 6.25" />
              </svg>
              om.hariomojha@gmail.com
            </a>
            <span className="text-stroke/50 hidden sm:inline">|</span>
            <span>Tel:</span>
            <a 
              href="tel:8115620702" 
              onMouseEnter={playHover}
              onClick={playClick}
              className="text-text-primary hover:text-[#89AACC] hover:border-[#89AACC] border border-stroke rounded-full px-3 py-1 bg-surface/40 backdrop-blur-sm transition-all duration-300 flex items-center gap-1 cursor-pointer shadow-sm shadow-black/10"
            >
              📞 +91 8115620702
            </a>
            <span className="text-stroke/50 hidden sm:inline">|</span>
            <span className="text-text-primary flex items-center gap-1">
              <span>📍</span> India
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            {/* Domain selector */}
            <div>
              <span className="text-[9px] text-muted uppercase font-mono block mb-1.5">Project Domain</span>
              <div className="flex flex-wrap gap-1">
                {domains.map((dom) => (
                  <button
                    key={dom}
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSelectedDomain(dom);
                    }}
                    className={`text-[10px] px-3.5 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                      selectedDomain === dom
                        ? 'bg-text-primary text-bg border-transparent font-semibold shadow-md'
                        : 'border-stroke text-muted hover:text-text-primary bg-bg/25'
                    }`}
                  >
                    {dom}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget selector */}
            <div>
              <span className="text-[9px] text-muted uppercase font-mono block mb-1.5">Budget Scale</span>
              <div className="flex flex-wrap gap-1">
                {budgets.map((bud) => (
                  <button
                    key={bud}
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSelectedBudget(bud);
                    }}
                    className={`text-[10px] px-3.5 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                      selectedBudget === bud
                        ? 'bg-text-primary text-bg border-transparent font-semibold shadow-md'
                        : 'border-stroke text-muted hover:text-text-primary bg-bg/25'
                    }`}
                  >
                    {bud}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline selector */}
            <div>
              <span className="text-[9px] text-muted uppercase font-mono block mb-1.5">Target Timeline</span>
              <div className="flex flex-wrap gap-1">
                {timelines.map((time) => (
                  <button
                    key={time}
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSelectedTimeline(time);
                    }}
                    className={`text-[10px] px-3.5 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                      selectedTimeline === time
                        ? 'bg-text-primary text-bg border-transparent font-semibold shadow-md'
                        : 'border-stroke text-muted hover:text-text-primary bg-bg/25'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Scoped Estimates Display Column */}
          <div className="lg:col-span-5 bg-bg/40 border border-stroke rounded-2xl p-4 flex flex-col justify-between gap-4 font-mono text-[11px] text-[#89AACC]">
            <div className="flex flex-col gap-2.5">
              <div className="flex justify-between border-b border-stroke/50 pb-1.5">
                <span>HOURS:</span>
                <span className="text-text-primary font-bold">~{estimatedHours} hrs</span>
              </div>
              <div className="flex flex-col gap-1 border-b border-stroke/50 pb-1.5">
                <span>SUGGESTED TECH:</span>
                <span className="text-text-primary leading-normal">{techSuggestion}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span>TARGET SCOPE:</span>
                <span className="text-text-primary leading-normal">{scopeScope}</span>
              </div>
            </div>

            {/* Send Scope Proposal Button */}
            <a
              href={mailtoLink}
              onMouseEnter={playHover}
              onClick={playClick}
              className="relative group rounded-full text-[10px] font-semibold py-2.5 bg-transparent text-text-primary text-center block"
            >
              <span className="absolute rounded-full accent-gradient opacity-100 animate-gradient-shift" style={{ inset: '-1.5px' }} />
              <span className="absolute inset-0 rounded-full bg-surface" />
              <span className="relative z-10 flex items-center justify-center gap-1.5 font-body">
                Send Scope Proposal ↗
              </span>
            </a>
          </div>

        </div>

      </div>

      {/* Marquee Banner */}
      <div className="w-full overflow-hidden border-y border-stroke bg-bg/40 py-2.5 mb-4 select-none relative z-10">
        <div 
          ref={marqueeRef} 
          className="inline-block whitespace-nowrap text-[9px] font-mono uppercase tracking-[0.2em] text-[#89AACC]/50 font-semibold"
        >
          <span>
            {"BUILDING THE FUTURE • ".repeat(25)}
          </span>
        </div>
      </div>

      {/* Footer bar */}
      <div className="w-full flex justify-between items-center px-6 pb-6 pt-2 border-t border-stroke/50 relative z-10 text-[9px] font-mono text-muted/50">
        <span>
          © {new Date().getFullYear()} HARIOM OJHA
        </span>
        <div className="flex gap-4">
          {[
            { label: 'Twitter', url: 'https://twitter.com' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/hariom-ojha/' },
            { label: 'Dribbble', url: 'https://dribbble.com' },
            { label: 'GitHub', url: 'https://github.com/Hariom1711' }
          ].map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-text-primary transition-colors duration-300"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
