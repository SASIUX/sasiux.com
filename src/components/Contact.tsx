import { FadeUp } from "./Section";
import { trackEvent, handleResumeDownload } from "@/lib/analytics";
import { motion } from "motion/react";

export function Contact() {
  return (
    <div className="relative min-h-[100vh] flex flex-col justify-center py-20 lg:py-32 overflow-hidden bg-[#0A0A0A]" id="contact">
      
      {/* Immersive Background Portrait - Right Offset */}
      <div className="absolute inset-0 lg:left-[40%] lg:w-[60%] h-full z-0 pointer-events-none flex items-end">
        <motion.img 
          initial={{ opacity: 0, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/Profile01.webp" 
          alt="Sasitharan A Portrait - Contact" 
          className="w-full h-full object-contain object-bottom lg:object-right-bottom opacity-60 lg:opacity-80"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Gradients to blend portrait edges without tinting the main subject */}
        {/* Left-to-right fade for desktop (only darkens the left side to merge with text) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A] via-40% to-transparent to-70% hidden lg:block opacity-90" />
        {/* Bottom-to-top fade for mobile/tablet to seamlessly fade into text */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] via-40% to-transparent to-90% lg:hidden opacity-90" />
        {/* Universal bottom edge fade to sit naturally above next section or footer */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none z-0" aria-hidden="true">
        <h2 className="font-display font-black text-[20vw] leading-none whitespace-nowrap">LET'S TALK</h2>
      </div>

      {/* Main Content Grid Aligned Left perfectly mimicking Hero structure */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 flex justify-start h-full">
        
        <div className="w-full lg:w-[65%] xl:w-[60%] flex flex-col justify-center py-10 relative">
          <FadeUp>
            <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 drop-shadow-md">AVAILABLE FOR NEW PROJECTS</div>
            
            <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] leading-[1.0] lg:leading-[0.95] tracking-tight text-white mb-6 text-balance drop-shadow-2xl">
              <span className="block [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">Let's build</span>
              <span className="block [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">something that</span>
              <span className="block text-gray-300 italic [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">carries weight.</span>
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed font-light max-w-xl text-balance drop-shadow-xl [text-shadow:_0_2px_10px_rgb(0_0_0_/_80%)] mb-12">
              Open to Senior Product Designer roles in Amsterdam · Berlin · Dublin · Remote EU
            </p>
          </FadeUp>

          <FadeUp delay={0.2} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 w-full max-w-2xl relative z-20">
            <ContactCard label="Email" value="sasi@sasiux.com" href="mailto:sasi@sasiux.com" />
            <ContactCard label="LinkedIn" value="linkedin.com/in/sasidesigns" href="https://linkedin.com/in/sasidesigns" />
            <ContactCard label="Portfolio" value="sasiux.com" href="https://sasiux.com" />
          </FadeUp>

          <FadeUp delay={0.3} className="flex flex-col sm:flex-row items-center justify-start gap-4 sm:gap-6 w-full relative z-20">
            <a
              href="mailto:sasi@sasiux.com"
              onClick={() => trackEvent('contact_email_click')}
              data-magnetic="true"
              className="bg-white text-black w-full sm:w-auto px-8 sm:px-10 h-14 flex items-center justify-center gap-2 rounded-full font-bold text-base transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-lg"
            >
              Start a Conversation →
            </a>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleResumeDownload();
              }}
              aria-label="Download my resume"
              className="bg-transparent text-white border border-white/30 w-full sm:w-auto px-8 sm:px-10 h-14 flex items-center justify-center gap-2 rounded-full font-medium text-base hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-105 cursor-pointer relative z-50 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Download CV ↓
            </button>
          </FadeUp>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ label, value, href }: { label: string, value: string, href: string }) {
  return (
    <a 
      href={href} 
      target="_blank"
      onClick={() => trackEvent('contact_social_click', { network: label })}
      className="glass-card-dark flex-1 p-5 flex flex-col items-start hover:bg-white/10 transition-all duration-300 border-white/10 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-2xl group relative overflow-hidden backdrop-blur-md shadow-lg"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <span className="text-[10px] sm:text-xs font-mono font-medium text-[#A3A3A3] mb-1 relative z-10 uppercase tracking-widest">{label}</span>
      <span className="text-white group-hover:text-gray-200 font-medium text-sm sm:text-base relative z-10 transition-colors w-full overflow-hidden text-ellipsis whitespace-nowrap">{value}</span>
    </a>
  );
}
