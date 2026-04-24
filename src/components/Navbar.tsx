import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { trackEvent, handleResumeDownload } from "@/lib/analytics";

export function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[data-theme]");
      // The nav bar is at the top of the screen. We check the element around y=60 (middle of the navbar roughly)
      const triggerY = 60; 
      
      let currentTheme = "dark"; // fallback
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentTheme = section.getAttribute("data-theme") || "dark";
        }
      });
      
      setIsDark(currentTheme === "dark");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Check after a tiny delay to ensure initial layout is done
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-colors duration-300 w-full max-w-fit px-4"
      aria-label="Main Navigation"
    >
      <div
        className={cn(
          "flex items-center justify-between sm:justify-start gap-4 sm:gap-6 px-3 sm:px-4 py-2 rounded-full border transition-colors duration-500",
          isDark
            ? "bg-white/10 border-white/10 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-2xl"
            : "bg-black/5 border-black/10 text-black shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] backdrop-blur-2xl"
        )}
      >
        <a 
          href="/" 
          onClick={() => trackEvent('nav_click', { link: 'home' })}
          className="font-display font-bold text-lg px-2 focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
          aria-label="Home page"
        >
          SA
        </a>
        <div className="flex items-center gap-3 md:gap-4 text-xs sm:text-sm font-medium">
          <a href="/#work" onClick={() => trackEvent('nav_click', { link: 'work' })} className="hover:opacity-70 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-1">Work</a>
          <a href="/#about" onClick={() => trackEvent('nav_click', { link: 'about' })} className="hidden sm:inline-block hover:opacity-70 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-1">About</a>
          <a href="/#contact" onClick={() => trackEvent('nav_click', { link: 'contact' })} className="hover:opacity-70 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-1">Contact</a>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            handleResumeDownload();
          }}
          aria-label="Download Curriculum Vitae PDF"
          className={cn(
            "px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer relative z-50 focus:outline-none focus:ring-2 focus:ring-offset-2",
            isDark
              ? "bg-white text-black hover:bg-gray-200 focus:ring-white"
              : "bg-black text-white hover:bg-black/80 focus:ring-black"
          )}
        >
          Download
        </button>
      </div>
    </motion.nav>
  );
}
