'use client';

interface ExperienceTimelineProps {
  playClick: () => void;
  playHover: () => void;
}

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    period: "April 2025 – Present",
    color: "#4E85BF",
    achievements: [
      "Shipped high-performance SaaS platforms including AIJobSync (AI career optimizer using Grok/OpenAI APIs) and EduStream LMS (React 19 & Socket.io learning portal).",
      "Developed secure payment systems (Razorpay/Stripe), custom RBAC systems, and database models (PostgreSQL, MongoDB, Prisma ORM).",
      "Optimized application performance and page load times by 40% using Next.js App Router, caching, and Redis indexing."
    ]
  },
  {
    role: "Full-Stack Developer",
    company: "Mindcom Consulting Pvt Ltd",
    period: "April 2023 – March 2025",
    color: "#89AACC",
    achievements: [
      "Engineered interactive SaaS features for HRMS platforms using React.js and Redux, boosting user engagement by 35%.",
      "Optimized complex data workflows and MongoDB queries, achieving a 20% reduction in response times for administrative dashboards.",
      "Collaborated on full-stack integration ensuring seamless data flow between Next.js frontends and Node.js backends."
    ]
  }
];

export function ExperienceTimeline({ playClick, playHover }: ExperienceTimelineProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 md:p-12">
      {/* 3D Glass Panel Container */}
      <div 
        className="w-full max-w-4xl bg-surface/50 border border-stroke rounded-[32px] p-6 md:p-10 flex flex-col justify-start relative overflow-hidden backdrop-blur-md select-none preserve-3d shadow-2xl shadow-black/40"
      >
        {/* Header */}
        <div className="flex justify-between items-end mb-8 md:mb-10 text-left w-full">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-px bg-stroke" />
              <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">Experience</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display italic text-text-primary leading-none">
              Career <span className="font-semibold text-text-primary">journey</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-2">
              Engineering web platforms and high-performance workflows across industries.
            </p>
          </div>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l-2 border-stroke pl-6 md:pl-10 text-left flex flex-col gap-8 w-full">
          
          {experiences.map((exp, idx) => (
            <div 
              key={`${exp.role}-${exp.company}`}
              onMouseEnter={playHover}
              className="relative group"
            >
              {/* Glowing timeline node dot */}
              <span 
                style={{ backgroundColor: exp.color }}
                className="absolute -left-[31px] md:-left-[47px] top-1 w-4.5 h-4.5 rounded-full border-4 border-bg group-hover:scale-125 transition-transform duration-300"
              />

              {/* Detail block */}
              <div className="flex flex-col gap-1.5 max-w-2xl bg-bg/20 p-5 rounded-2xl border border-stroke/70 group-hover:border-stroke hover:bg-bg/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
                  <h3 className="text-base sm:text-lg font-semibold text-text-primary group-hover:text-white transition-colors duration-300">
                    {exp.role}
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#89AACC] font-semibold bg-stroke/30 px-2.5 py-0.5 rounded-full border border-white/5">
                    {exp.period}
                  </span>
                </div>
                
                <span className="text-xs font-mono text-muted/80 mb-2 block">
                  {exp.company}
                </span>

                <ul className="list-disc pl-4 text-xs flex flex-col gap-1 text-muted">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="leading-relaxed">{ach}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
