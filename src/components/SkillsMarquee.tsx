import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function SkillsMarquee() {
  const marquee1 = [
    "Figma Expert", "Design Systems", "CRO", "AI Interface Design", 
    "WCAG 2.1", "Enterprise UX", "Life-Safety Systems", "Mobile Design", 
    "UX Research", "Stakeholder Management", "FMEA Analysis"
  ];

  const marquee2 = [
    "Prototyping", "DesignOps", "Dev Handoff", "UX Writing", 
    "Journey Mapping", "Information Architecture", "Figma Make AI", 
    "Google Stitch", "Antigravity", "Claude", "Usability Testing", 
    "Multi-Actor Platform Design"
  ];

  return (
    <div className="py-24 overflow-hidden bg-[#0A0A0A] border-y border-white/5 flex flex-col gap-6" id="process">
      <MarqueeRow items={marquee1} direction="left" speed={40} />
      <MarqueeRow items={marquee2} direction="right" speed={50} />
    </div>
  );
}

function MarqueeRow({ items, direction = "left", speed = 40 }: { items: string[], direction?: "left" | "right", speed?: number }) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Duplicate items to ensure smooth infinite loop
  const duplicatedItems = [...items, ...items, ...items];

  // We can't easily animate with simple CSS left/right since the width changes.
  // We'll use Framer Motion, animating x from 0 to -33.33% (since we duplicated 3 times).
  
  return (
    <div 
      className="flex relative w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="flex gap-4 px-2 whitespace-nowrap w-max"
        animate={{
          x: direction === "left" ? ["0%", "-33.33%"] : ["-33.33%", "0%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
          // Not totally pausing with framer motion easily without complex controls, 
          // but we can adjust animation state if we want. For simplicity, 
          // let's use CSS animation approach for easier pause on hover.
        }}
        style={{
          // Use CSS animation for easier playState handling
          animation: `${direction === "left" ? 'marquee-left' : 'marquee-right'} ${speed}s linear infinite`,
          animationPlayState: isHovered ? 'paused' : 'running'
        }}
      >
        {duplicatedItems.map((item, i) => (
          <div 
            key={`${item}-${i}`} 
            className="glass-card-dark px-6 py-3 rounded-full border-white/10 text-white/90 font-mono text-sm tracking-tight whitespace-nowrap"
          >
            {item}
          </div>
        ))}
      </motion.div>
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-33.333% - 0.333rem)); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(calc(-33.333% - 0.333rem)); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
