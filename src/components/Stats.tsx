'use client';

const stats = [
  {
    value: "3+",
    label: "Years Experience",
    description: "Developing robust client backends, scalable Next.js interfaces, and integrating AI endpoints."
  },
  {
    value: "20+",
    label: "Projects Done",
    description: "Successfully shipped web apps, booking systems, real estate hubs, and proprietary SaaS platforms."
  },
  {
    value: "100%",
    label: "Satisfied Clients",
    description: "Delivering projects on schedule with clean code practices, optimized assets, and visual polish."
  }
];

export function Stats() {
  return (
    <div className="flex flex-col gap-6 md:gap-8 w-full text-left select-none">
      <div className="flex items-center gap-3">
        <div className="w-6 h-px bg-stroke" />
        <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">Overview</span>
      </div>

      <div className="flex flex-col gap-6">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            className="flex flex-col items-start border-l-2 border-stroke pl-4 hover:border-[#89AACC] transition-colors duration-300"
          >
            {/* Value Display */}
            <div className="text-4xl md:text-5xl font-display italic text-text-primary leading-none">
              {stat.value}
            </div>
            
            {/* Label */}
            <h3 className="text-[10px] text-[#89AACC] uppercase tracking-wider font-mono mt-2 mb-1">
              {stat.label}
            </h3>
            
            {/* Description */}
            <p className="text-xs text-muted leading-relaxed max-w-xs">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
