import { ReactNode, Key } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  theme: "light" | "dark" | "cream";
  children: ReactNode;
  className?: string;
}

export function Section({ id, theme, children, className }: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme === "dark" ? "dark" : "light"}
      className={cn(
        "relative w-full overflow-hidden",
        theme === "dark" ? "bg-[#0A0A0A] text-white" : 
        theme === "cream" ? "bg-[#FAFAF9] text-[#0A0A0A]" : "bg-[#FFFFFF] text-[#0A0A0A]",
        className
      )}
    >
      {/* Decorative grain overlay for light/cream theme */}
      {(theme === "light" || theme === "cream") && (
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ 
            backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          }}
        />
      )}
      
      {children}
    </section>
  );
}

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  key?: Key;
}

export function FadeUp({ children, className, delay = 0, y = 40 }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredText({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) {
  // split text into words
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(12px)",
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className={cn("flex flex-wrap gap-x-2 gap-y-1", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      custom={1}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block relative overflow-hidden">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
