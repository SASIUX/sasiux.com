import { FadeUp, StaggeredText } from "./Section";

export function About() {
  return (
    <div className="py-32 lg:py-48 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto w-full relative" id="about">
      
      {/* Immersive Headline */}
      <div className="mb-20 lg:mb-32">
        <div className="mb-8 flex flex-col">
          <StaggeredText 
            text="SYSTEMS THINKING." 
            className="font-display font-black text-5xl sm:text-7xl md:text-[90px] lg:text-[140px] leading-[0.85] tracking-tighter text-[#0A0A0A] uppercase -ml-1 sm:-ml-2 mb-4"
          />
          <div className="w-16 h-2 bg-[#0A0A0A] mt-6" />
        </div>
        <FadeUp delay={0.4}>
          <h3 className="text-2xl sm:text-3xl lg:text-5xl font-medium tracking-[-0.02em] text-[#0A0A0A] max-w-4xl leading-[1.15] text-balance">
            I studied how aircraft don't fall. <br className="hidden sm:block" /> Now I design software that doesn't fail.
          </h3>
        </FadeUp>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-16 border-t border-[#0A0A0A]/10 pt-16">
        
        {/* LEFT COLUMN - THE NARRATIVE */}
        <div className="lg:col-span-6 flex flex-col gap-10 lg:pr-8">
          
          <FadeUp delay={0.1}>
            <div className="text-xs font-mono font-bold text-[#A3A3A3] tracking-widest uppercase mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#0A0A0A] opacity-30"></span>
              The Engineering Lens
            </div>
            <div className="space-y-8 text-[#404040] text-lg sm:text-xl leading-[1.65] font-light">
              <p>
                My background in Aeronautical Engineering gave me something most designers don't have — <span className="text-[#0A0A0A] font-semibold bg-black/5 px-1.5 py-0.5 rounded">first-principles systems thinking</span>. Aerospace engineers don't design beautiful planes. They design planes that don't fall.
              </p>
              <p>
                That rigid, zero-tolerance lens shaped every product I've built. At <strong className="text-[#0A0A0A] font-medium">Pepul Tech</strong>, it meant designing social loops that kept 1M+ users engaged without algorithmic fatigue. At <strong className="text-[#0A0A0A] font-medium">Nibav Lifts</strong>, it means architecting emergency response systems where a design failure literally means someone is trapped.
              </p>
              <p className="text-2xl font-medium text-[#0A0A0A] leading-tight border-l-4 border-[#0A0A0A] pl-5 mt-10">
                Over the last 7+ years, I've shipped 10+ enterprise products from zero to one. The lens hasn't changed. Only the stakes have.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.3} className="pt-4">
             <div className="inline-flex items-center gap-3 px-5 py-3 border whitespace-nowrap border-[#0A0A0A]/10 bg-white shadow-sm hover:border-[#0A0A0A]/30 hover:shadow-md transition-all rounded-full text-xs font-mono font-semibold uppercase tracking-widest text-[#0A0A0A] cursor-default">
               <span className="relative flex h-2.5 w-2.5">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
               </span>
               Open to Relocation (EU/UK)
             </div>
          </FadeUp>
        </div>

        {/* RIGHT COLUMN - THE TIMELINE GRID */}
        <div className="lg:col-span-6 flex flex-col relative lg:pl-8 lg:border-l border-[#0A0A0A]/10">
          
          {/* CURRENT ROLE HIGHLIGHT */}
          <FadeUp delay={0.2} className="group relative bg-[#0A0A0A] text-white p-8 sm:p-10 rounded-3xl mb-16 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5 overflow-hidden transition-transform duration-500 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <div className="text-xs font-mono font-bold text-white/40 tracking-widest uppercase mb-8 flex justify-between items-center relative z-10">
              <span>Currently (2024 - Present)</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white opacity-50 animate-pulse"></span>
            </div>
            
            <div className="relative z-10 mb-10">
              <h4 className="text-3xl sm:text-5xl font-display font-black leading-[1.05] tracking-tight mb-4">
                Senior Product Designer
              </h4>
              <div className="text-xl sm:text-2xl text-white/70 font-light">
                Nibav Lifts / EN Elevators
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 text-xs font-mono uppercase tracking-widest font-bold relative z-10">
              <span className="px-4 py-2 bg-white text-[#0A0A0A] rounded-full shadow-sm">SaaS</span>
              <span className="px-4 py-2 border border-white/20 text-white rounded-full bg-white/5 backdrop-blur-sm">B2B Enterprise</span>
              <span className="px-4 py-2 border border-[#DC2626]/30 text-[#DC2626] rounded-full bg-[#DC2626]/10 backdrop-blur-sm">Life-safety</span>
            </div>
          </FadeUp>

          {/* HISTORIC TIMELINE */}
          <FadeUp delay={0.4}>
            <div className="text-xs font-mono font-bold text-[#A3A3A3] tracking-widest uppercase mb-8 flex items-center gap-3">
               <span className="w-2 h-2 rounded-full bg-[#0A0A0A] opacity-20"></span>
               Previous Experience
            </div>
            <div className="flex flex-col border-t border-[#0A0A0A]/10">
              <TimelineRow 
                year="2020–2023" 
                title="Google Play Best App '23" 
                role="Senior UI/UX Designer @ Pepul Tech" 
                highlight 
              />
              <TimelineRow 
                year="2018–2020" 
                title="B2C Prop-Tech UX" 
                role="Junior UI/UX Designer @ HousingMan.com" 
              />
              <TimelineRow 
                year="2017–2018" 
                title="SaaS Product Design" 
                role="Junior UI/UX Designer @ MacAppStudio" 
              />
            </div>
          </FadeUp>

        </div>
      </div>
    </div>
  );
}

function TimelineRow({ year, title, role, highlight }: { year: string, title: string, role: string, highlight?: boolean }) {
  return (
    <div className="group grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-6 py-8 border-b border-[#0A0A0A]/10 hover:border-[#0A0A0A]/30 transition-colors items-start cursor-default">
      <div className="font-mono text-xs font-bold text-[#A3A3A3] tracking-widest group-hover:text-[#0A0A0A] transition-colors mt-2 sm:mt-1 uppercase">{year}</div>
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <div className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-[-0.02em]">{title}</div>
          {highlight && <span className="inline-flex px-2 py-1 bg-[#E5B800]/10 border border-[#E5B800]/20 text-[#E5B800] text-[10px] uppercase font-mono tracking-widest font-bold rounded shadow-sm items-center gap-1.5"><span className="text-[12px] leading-none">🏆</span> Award Winner</span>}
        </div>
        <div className="text-base sm:text-lg text-[#525252] leading-snug">{role}</div>
      </div>
    </div>
  );
}
