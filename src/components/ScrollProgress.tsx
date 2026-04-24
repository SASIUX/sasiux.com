import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Simple observer to check if we're over a dark section
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the top-most visible section near the very top of screen
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          const bg = visibleEntries[0].target.getAttribute("data-theme");
          setIsDark(bg === "dark");
        }
      },
      {
        threshold: 0,
        rootMargin: "-10px 0px -99% 0px", // Trigger when section hits the top 10px
      }
    );

    document.querySelectorAll("section[data-theme]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 z-[100] transform-origin-left transition-colors duration-300"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
        backgroundColor: isDark ? "rgba(255, 255, 255, 0.8)" : "rgba(10, 10, 10, 0.8)"
      }}
    />
  );
}
