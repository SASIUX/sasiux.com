import { motion } from "motion/react";
import { FadeUp } from "./Section";
import { trackEvent, handleResumeDownload } from "@/lib/analytics";

export function Hero() {
  return (
    <div className="relative min-h-[100vh] w-full flex items-center bg-[#0A0A0A] overflow-hidden pt-20 lg:pt-0">
      
      {/* Immersive Background Portrait - Fixed Right Offset */}
      <div className="absolute inset-0 lg:left-[40%] lg:w-[60%] h-full z-0 pointer-events-none flex items-end">
        
        {/* Un-tinted portrait - object-contain on mobile ensures no cropping */}
        <motion.img 
          initial={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/Profile02.webp" 
          alt="Sasitharan A Portrait" 
          className="w-full h-full object-contain object-bottom lg:object-right-bottom opacity-80 lg:opacity-100"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=2690&auto=format&fit=crop";
          }}
        />
        
        {/* Gradients to blend portrait edges without tinting the main subject */}
        {/* Left-to-right fade for desktop (only darkens the left side to merge with text) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A] via-40% to-transparent to-60% hidden lg:block opacity-90" />
        {/* Bottom-to-top fade for mobile/tablet to seamlessly fade into text */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] via-40% to-transparent to-90% lg:hidden opacity-90" />
        {/* Universal bottom edge fade to sit naturally above next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      </div>

      {/* Main Content Grid Aligned */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 flex justify-start h-full">
        
        <div className="w-full lg:w-[65%] xl:w-[60%] flex flex-col justify-center py-10 sm:py-20 relative">
          
          {/* Balanced Structured Headline - Responsive Scaling & High Contrast Shadows */}
          <FadeUp delay={0.2}>
            <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl lg:text-[84px] leading-[1.1] tracking-tight sm:tracking-[-0.03em] flex flex-col gap-1 sm:gap-2 drop-shadow-2xl">
              <span className="block text-white [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">Aerospace engineer</span>
              <span className="block text-white/80 italic [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">who designs products</span>
              <span className="block text-white [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">that don't fail.</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.4} className="mt-6 sm:mt-8">
            <div className="w-12 h-[2px] bg-white/50 mb-4 sm:mb-6 shadow-[0_0_10px_rgba(255,255,255,0.3)]" aria-hidden="true"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed font-light max-w-xl text-balance drop-shadow-xl [text-shadow:_0_2px_10px_rgb(0_0_0_/_80%)]">
              <span className="text-white font-medium">Not metaphorically — literally.</span> Seven years shipping enterprise SaaS and consumer apps at scale. Failure-mode thinking applied to every flow.
            </p>
          </FadeUp>

          {/* Minimalist Award/Stat Row instead of chunky cards */}
          <FadeUp delay={0.6} className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 py-6 border-y border-white/10 max-w-2xl">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-yellow-500" aria-hidden="true">🏆</span>
                <span className="text-white font-medium text-sm tracking-wide">Google Play Best App '23</span>
              </div>
              <span className="text-gray-400 text-[10px] sm:text-[11px] font-mono ml-6 uppercase tracking-wider">Pepul · 1M+ Users</span>
            </div>
            
            <div className="hidden sm:block w-[1px] h-8 bg-white/20" aria-hidden="true"></div>
            
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-white" aria-hidden="true">⚡</span>
                <span className="text-white font-medium text-sm tracking-wide">10 Enterprise V1s</span>
              </div>
              <span className="text-gray-400 text-[10px] sm:text-[11px] font-mono ml-6 uppercase tracking-wider">Nibav · Sole Designer</span>
            </div>
          </FadeUp>

          {/* Primary & Secondary Call to Actions */}
          <FadeUp delay={0.8} className="mt-8 sm:mt-12 flex flex-wrap items-center gap-3 sm:gap-4 relative z-20">
            <a
              href="#work"
              onClick={() => trackEvent('explore_work_click')}
              aria-label="Scroll to explore work section"
              className="bg-white text-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-semibold tracking-wide hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white transition-transform duration-300"
            >
              Explore Work
            </a>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleResumeDownload();
              }}
              aria-label="Download Curriculum Vitae PDF"
              className="bg-transparent text-white border border-white/30 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/70 transition-all duration-300 inline-block text-center"
            >
              Download CV
            </button>
          </FadeUp>
          
        </div>

        {/* BOTTOM META (Desktop Only) */}
        <FadeUp delay={1.1} y={20} className="absolute bottom-8 left-4 md:left-16 font-mono text-xs text-gray-400 flex items-center gap-2 z-20 hidden lg:flex uppercase tracking-wider" aria-hidden="true">
          <span className="text-gray-300">📍 Chennai</span>
          <span className="opacity-50 mx-2">/</span>
          <span>Open to — Amsterdam · Berlin · Dublin</span>
        </FadeUp>

      </div>
    </div>
  );
}
