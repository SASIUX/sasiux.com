import { FadeUp } from "./Section";

export function WebsiteComparison() {
  return (
    <div className="py-32 lg:py-40 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto w-full">
      <FadeUp className="text-center mb-24 max-w-3xl mx-auto">
        <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-4">THE RECEIPTS</div>
        <h2 className="font-display font-black text-5xl md:text-7xl tracking-tight mb-8">
          Before. After. Judge for yourself.
        </h2>
        <p className="text-xl text-[#525252] leading-relaxed">
          Two live websites. One designer. Click both to see what 7 years of design judgment looks like applied to a real business.
        </p>
      </FadeUp>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <FadeUp delay={0.2} className="group flex flex-col h-full">
          <div className="text-sm font-mono font-bold mb-4 flex items-center justify-between px-2">
            <span className="text-[#A3A3A3]">BEFORE</span>
            <a href="https://nibavlifts.com" target="_blank" className="text-black hover:underline underline-offset-4 decoration-black/30">nibavlifts.com ↗</a>
          </div>
          <a href="https://nibavlifts.com" target="_blank" className="flex flex-col relative aspect-[4/3] rounded-3xl overflow-hidden glass-card-light transition-transform duration-500 group-hover:scale-[1.02] shadow-[0_10px_30px_-5px_rgba(0,0,0,0.1)] border border-black/5">
            {/* Fake browser bar (Light Template) */}
            <div className="h-8 bg-[#F1F1F1] border-b border-[#D1D1D1] flex items-center px-4 gap-1.5 shrink-0 z-10 w-full">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ED6A5E]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#F4BF4F]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#61C554]" />
            </div>
            
            <div className="relative flex-1 w-full overflow-hidden bg-white">
              <img 
                src="/nibav-before-redesign.webp" 
                alt="Old Website Screenshot"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
            </div>
          </a>
        </FadeUp>

        <FadeUp delay={0.3} className="group flex flex-col h-full">
          <div className="text-sm font-mono font-bold mb-4 flex items-center justify-between px-2">
            <span className="text-[#0A0A0A]">AFTER (My Redesign)</span>
            <a href="https://nibavlifts.in" target="_blank" className="text-[#0A0A0A] hover:underline underline-offset-4 font-bold">nibavlifts.in ↗</a>
          </div>
          <a href="https://nibavlifts.in" target="_blank" className="flex flex-col relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#1A1A1A] border border-black/10 transition-transform duration-500 group-hover:scale-[1.02] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
            {/* Fake browser bar (Dark Template matching the attached design) */}
            <div className="h-8 bg-[#2A2A2A] border-b border-black/20 flex items-center px-4 gap-1.5 shrink-0 z-10 w-full">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ED6A5E]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#F4BF4F]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#61C554]" />
            </div>
            
            <div className="relative flex-1 w-full overflow-hidden">
              <img 
                src="/nibav-after-redesign..webp" 
                alt="New Nibav Lifts Redesign Screenshot"
                className="absolute inset-0 w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </a>
        </FadeUp>
      </div>
    </div>
  );
}
