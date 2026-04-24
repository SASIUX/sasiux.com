import { FadeUp } from "./Section";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Extract number from string if possible
  const numMatches = value.match(/[\d.]+/);
  const numStr = numMatches ? numMatches[0] : null;
  const num = numStr ? parseFloat(numStr) : 0;
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (isInView && num > 0) {
      motionValue.set(num);
    }
  }, [isInView, num, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current && num > 0) {
        // preserve decimal if present
        const hasDecimals = numStr?.includes(".");
        if (hasDecimals) {
          ref.current.textContent = value.replace(numStr!, latest.toFixed(1));
        } else {
          ref.current.textContent = value.replace(numStr!, Math.round(latest).toString());
        }
      }
    });
  }, [springValue, num, value, numStr]);

  if (!numStr) return <span>{value}</span>;

  return <span ref={ref}>{value.replace(numStr, "0")}</span>;
}

export function CredibilityBar() {
  const metrics = [
    { title: "🏆 2023", sub: "Google Play Best App · Pepul" },
    { title: "10", sub: "V1 SaaS Products · Nibav" },
    { title: "4.2★", sub: "Pepul Rating · 9K+ reviews" },
    { title: "7+", sub: "Years of shipped work" },
  ];

  return (
    <div className="relative py-24 sm:py-32 w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
        <h2 className="font-display font-black text-[15vw] leading-none whitespace-nowrap">THE RECEIPTS</h2>
      </div>

      <FadeUp className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
        {metrics.map((metric, i) => (
          <div key={i} className="px-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h3 className="font-display font-bold text-5xl sm:text-6xl text-white mb-2">
              {metric.title.includes("🏆") ? (
                <span>🏆 <AnimatedNumber value="2023" /></span>
              ) : (
                <AnimatedNumber value={metric.title} />
              )}
            </h3>
            <p className="font-mono text-sm text-[#A3A3A3]">{metric.sub}</p>
          </div>
        ))}
      </FadeUp>
    </div>
  );
}
