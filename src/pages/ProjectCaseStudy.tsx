import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Activity, MapPin, RefreshCw, ShieldAlert, Cpu } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Section, FadeUp } from "@/components/Section";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

function InteractiveFMEA() {
  const steps = [
    { name: "Passenger", fail: "Panic or Medical Emergency", response: "Simple 1-button interface with calming audio feedback." },
    { name: "Button", fail: "Mechanical Jam", response: "Redundant secondary sensor array (voice triggers)." },
    { name: "IOT Signal", fail: "Network Weakness", response: "Fallback protocol to SMS-based alert system." },
    { name: "Dispatch Console", fail: "Signal Lost in Noise", response: "Un-dismissable audible alarm for critical alerts." },
    { name: "Operator", fail: "Cognitive Overload", response: "Traffic light UI. Maximum of 3 red emergencies allowed." },
    { name: "Technician Alert", fail: "Dead Device / Out of Zone", response: "Auto-escalation to next closest technician after 60s." },
    { name: "Field Response", fail: "Traffic / Blockage", response: "Dynamic routing and live ETA sync with dispatch." },
    { name: "Resolution", fail: "Incomplete Fix", response: "Mandatory photographic evidence and OTP." }
  ];

  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="bg-white border text-left border-black/10 rounded-2xl p-8 relative isolate overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div className="flex flex-wrap gap-y-4 gap-x-2 font-mono text-sm relative z-10">
        {steps.map((step, i) => (
          <div key={step.name} className="flex items-center gap-2">
            <button 
              onMouseEnter={() => setActiveStep(i)}
              onMouseLeave={() => setActiveStep(null)}
              onClick={() => setActiveStep(i === activeStep ? null : i)}
              className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg font-bold transition-all ${activeStep === i ? "bg-black text-white scale-105 shadow-xl" : "bg-[#FAFAF9] border border-black/10 text-black hover:border-black/30 hover:bg-gray-100"}`}
            >
              {step.name}
            </button>
            {i < steps.length - 1 && <span className="text-[#A3A3A3]">→</span>}
          </div>
        ))}
      </div>
      
      <div className="mt-8 min-h-[140px] md:min-h-[120px] relative">
        <AnimatePresence mode="wait">
          {activeStep !== null ? (
            <motion.div 
              key="details"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0A0A0A] text-white p-6 rounded-xl flex flex-col md:flex-row gap-6 shadow-2xl border border-[#333]"
            >
              <div className="flex-1">
                <div className="text-[#DC2626] font-bold text-xs tracking-widest mb-2 uppercase flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> Potential Failure
                </div>
                <div className="font-display text-xl">{steps[activeStep].fail}</div>
              </div>
              <div className="hidden md:block w-px bg-white/10" />
              <div className="md:hidden h-px w-full bg-white/10" />
              <div className="flex-1">
                <div className="text-[#10B981] font-bold text-xs tracking-widest mb-2 uppercase flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Design Response
                </div>
                <div className="font-medium text-white/90">{steps[activeStep].response}</div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="h-full flex items-center justify-center border-2 border-dashed border-black/10 rounded-xl bg-[#FAFAF9] p-6 lg:p-0"
            >
              <div className="text-[#A3A3A3] font-mono text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Hover or tap any stage to reveal failure mode analysis (FMEA)
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AnnotatedImage({ 
  alt, src, isDark, annotations = [], aspect = "video" 
}: { 
  alt: string, src?: string, isDark?: boolean, annotations?: { x: number, y: number, text: string, title?: string }[], aspect?: "video" | "auto" | "portrait" 
}) {
  const [activeAnno, setActiveAnno] = useState<number | null>(null);

  const aspectClass = aspect === "auto" ? "" : aspect === "portrait" ? "aspect-[3/4]" : "aspect-video";

  return (
    <div className={`w-full relative ${isDark ? "bg-[#141414] border-white/10" : "bg-[#FAFAF9] border-black/10"} rounded-3xl shadow-2xl border ${aspectClass}`}>
      <img
        src={src || `https://picsum.photos/seed/${alt.replace(/\s/g,'')}/1200/800?blur=4`}
        alt={alt}
        className={`w-full ${aspect === "auto" ? "h-auto" : "h-full object-cover"} rounded-[22px] ${!src ? (isDark ? "filter grayscale mix-blend-screen opacity-50" : "filter grayscale mix-blend-multiply opacity-50") : ""}`}
        onError={(e) => {
          e.currentTarget.src = `https://picsum.photos/seed/${alt.replace(/\s/g,'')}/1200/800?blur=4`;
          e.currentTarget.classList.add("filter", "grayscale", "opacity-50");
          if (isDark) e.currentTarget.classList.add("mix-blend-screen");
          else e.currentTarget.classList.add("mix-blend-multiply");
        }}
        referrerPolicy="no-referrer"
      />
      
      {/* Annotations layer */}
      {annotations.map((anno, i) => (
        <div 
          key={i} 
          className="absolute z-20"
          style={{ left: `${anno.x}%`, top: `${anno.y}%` }}
          onMouseEnter={() => setActiveAnno(i)}
          onMouseLeave={() => setActiveAnno(null)}
        >
          <div className="relative group cursor-pointer -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            {/* Pulsing beacon behind */}
            <span className="absolute inline-flex h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-blue-500 opacity-40 animate-ping"></span>
            
            {/* The dot */}
            <span className="relative flex items-center justify-center rounded-full h-8 w-8 bg-blue-600 text-white font-mono text-sm font-bold border-[3px] border-white shadow-xl transition-transform group-hover:scale-110">
              {i + 1}
            </span>
          </div>
          
          <AnimatePresence>
            {activeAnno === i && (
              <motion.div 
                initial={{ opacity: 0, y: 15, scale: 0.9, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 10, scale: 0.95, filter: "blur(2px)" }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute z-30 top-full left-1/2 w-56 sm:w-72 mt-4 -translate-x-1/2 bg-white text-black p-4 md:p-5 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-black/5 origin-top pointer-events-none"
              >
                {anno.title && <div className="font-bold text-sm mb-2 text-[#0A0A0A]">{anno.title}</div>}
                <div className="text-sm text-[#525252] leading-relaxed">{anno.text}</div>
                {/* Visual Connector / Arrow */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-black/5 rotate-45 rounded-tl-sm" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function CaseStudyHeader() {
  return (
    <div className="relative min-h-[100vh] flex flex-col justify-end pb-12 pt-40 md:pt-48 md:pb-20 bg-[#0A0A0A] overflow-hidden text-white" id="case-study-hero">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-50 filter saturate-0 brightness-[0.7] scale-105"
          poster="https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2000&h=1200&auto=format&fit=crop"
        >
          <source src="https://cdn.pixabay.com/video/2020/05/26/40228-425251644_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 md:px-16 md:px-16 relative z-10 flex flex-col justify-end h-full mt-auto">
        <FadeUp>
          <div className="flex items-center gap-4 mb-8">
            <div className="text-xs font-mono font-bold text-white/50 tracking-widest bg-white/10 px-4 py-2 rounded-full border border-white/10 uppercase">
              Project Header
            </div>
          </div>
          <h1 className="font-display font-black text-[60px] md:text-[100px] lg:text-[160px] leading-[0.9] tracking-[-0.04em] text-white mb-8 text-balance max-w-7xl uppercase">
            When Design <br className="hidden md:block" /> Saves Lives.
          </h1>
          <p className="text-2xl md:text-4xl lg:text-5xl text-white/80 font-medium leading-tight mb-16 max-w-4xl tracking-tight">
            Designing the emergency response system for Nibav IOT — where every UI decision is a life-safety decision.
          </p>
        </FadeUp>

        <FadeUp delay={0.2} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 pt-12 border-t border-white/20">
          <div>
            <div className="text-[10px] font-mono text-white/50 mb-3 tracking-widest uppercase">Client</div>
            <div className="font-medium text-white/90 text-sm md:text-base">Nibav Lifts / EN Elevators</div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-white/50 mb-3 tracking-widest uppercase">Role</div>
            <div className="font-medium text-white/90 text-sm md:text-base">Lead Product Designer <br/> (Solo)</div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-white/50 mb-3 tracking-widest uppercase">Duration</div>
            <div className="font-medium text-white/90 text-sm md:text-base">2024–Present</div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-white/50 mb-3 tracking-widest uppercase">Platform / Type</div>
            <div className="font-medium text-white/90 text-sm md:text-base">Web (Admin) + Mobile <br /> B2B Enterprise SaaS</div>
          </div>
          <div className="col-span-2 lg:col-span-1 border-l border-[#DC2626]/30 pl-4 lg:pl-8">
            <div className="text-[10px] font-mono text-[#DC2626] font-bold mb-3 tracking-widest uppercase">The Stakes</div>
            <div className="font-medium text-[#DC2626] text-sm md:text-base">Real. People trapped in malfunctioning lifts.</div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

function SectionHeading({ title, subtitle, isDark = false }: { title: string, subtitle?: string, isDark?: boolean }) {
  return (
    <div className="mb-12 md:mb-16">
      <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight uppercase border-b-2 inline-block pb-1 pr-6 mb-4 ${isDark ? "text-white border-white" : "text-[#0A0A0A] border-[#0A0A0A]"}`}>
        {title}
      </h2>
      {subtitle && <p className={`font-mono text-sm max-w-2xl ${isDark ? "text-[#A3A3A3]" : "text-[#525252]"}`}>{subtitle}</p>}
    </div>
  );
}

function ImagePlaceholder({ alt, aspect = "video", isDark = false, src }: { alt: string, aspect?: "auto" | "video" | "square", isDark?: boolean, src?: string }) {
  return (
    <div className={`w-full relative ${isDark ? "bg-[#141414] border-white/10" : "bg-[#E5E5E5] border-black/5"} rounded-3xl overflow-hidden shadow-2xl mb-12 border ${aspect === "video" ? "aspect-video" : aspect === "square" ? "aspect-square" : "min-h-[300px] md:min-h-[500px]"}`}>
      <img
        src={src || `https://picsum.photos/seed/${alt.replace(/\s/g,'')}/1200/800?blur=2`}
        alt={alt}
        className={`w-full ${aspect !== "auto" ? "h-full" : "h-auto"} object-cover ${!src ? (isDark ? "filter grayscale opacity-60 mix-blend-screen" : "filter grayscale opacity-60 mix-blend-multiply") : ""}`}
        onError={(e) => {
          // Fallback to placeholder if the local image is not found
          e.currentTarget.src = `https://picsum.photos/seed/${alt.replace(/\s/g,'')}/1200/800?blur=2`;
          e.currentTarget.classList.add("filter", "grayscale", "opacity-60");
          if (isDark) {
            e.currentTarget.classList.add("mix-blend-screen");
          } else {
            e.currentTarget.classList.add("mix-blend-multiply");
          }
        }}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export function ProjectCaseStudy() {
  return (
    <div className="relative selection:bg-[#0A0A0A] selection:text-white bg-[#FAFAF9] font-sans">
      <ScrollProgress />
      <Navbar />

      <main>
        <CaseStudyHeader />

        {/* THE HOOK */}
        <Section theme="light" className="py-24 md:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <h2 className="font-display text-4xl md:text-5xl lg:text-[64px] font-black tracking-tight mb-8 leading-[1.1]">
                Most UX designers worry about bounce rate. 
                <br /><br />
                I designed a system where the bounce is a person trapped in a malfunctioning lift.
              </h2>
              <p className="text-2xl md:text-3xl text-[#525252] leading-relaxed font-medium mt-16">
                 This is the Nibav IOT Emergency Response Platform. 
                 <br />
                 It's not a case study about conversion.
                 <br />
                 <strong className="text-black bg-black/5 px-2 py-1 mt-2 inline-block rounded">It's a case study about seconds that matter.</strong>
              </p>
            </FadeUp>
          </div>
        </Section>

        {/* CONTEXT */}
        <Section theme="dark" className="py-24 md:py-32 relative">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] select-none pointer-events-none overflow-hidden h-full">
             <div className="font-display font-black text-[20vw] leading-none [writing-mode:vertical-rl]">CONTEXT</div>
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-8 relative z-10">
            <FadeUp>
              <SectionHeading title="Context" isDark={true} />
              <div className="prose prose-invert prose-lg md:prose-xl max-w-none leading-relaxed text-white/80">
                <p>
                  Nibav Lifts manufactures premium home elevators installed in luxury residences across India, Australia, and the Middle East.
                </p>
                <p className="text-white text-2xl font-bold my-8">
                  Every lift comes with a physical red emergency button. When a passenger presses it — they are stuck, alone, and waiting.
                </p>
                <p>
                  The button triggers an IOT signal.<br />
                  Someone has to receive it.<br />
                  Someone has to act on it.<br />
                  Fast.
                </p>
                
                <div className="glass-card-dark p-8 md:p-10 my-16 border-l-4 border-l-[#DC2626]">
                  <h4 className="font-display font-bold text-2xl text-white mb-6 uppercase tracking-tight">Before this project existed, here was the reality:</h4>
                  <ul className="space-y-4 mb-0 list-none pl-0">
                    <li className="flex items-start gap-4">
                      <span className="text-[#DC2626] font-bold">—</span> <span>IOT signals arrived via unstructured alerts</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-[#DC2626] font-bold">—</span> <span>The SWP team (Stuck With Passenger) relied on phone calls and WhatsApp to coordinate</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-[#DC2626] font-bold">—</span> <span>Field technician dispatch was manual</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-[#DC2626] font-bold">—</span> <span>Rescue reporting was paper-based</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-[#DC2626] font-bold">—</span> <span>Management had no real-time visibility</span>
                    </li>
                  </ul>
                </div>
                
                <h3 className="font-display text-4xl text-white font-black leading-tight border-l-4 border-white pl-6">
                  A system where seconds matter was running on WhatsApp and memory.<br/><br/>
                  I was assigned as the sole designer to fix it.
                </h3>
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* MY UNFAIR ADVANTAGE */}
        <Section theme="cream" className="py-24 md:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <SectionHeading title="My Unfair Advantage" />
              
              <div className="prose prose-lg md:prose-xl max-w-none text-[#525252] leading-relaxed mb-16">
                <p className="text-3xl text-black font-display font-black leading-tight mb-8">
                  I'm an Aeronautical Engineer by training.
                </p>
                <p>
                  Aerospace engineering isn't about making beautiful planes. It's about making planes that don't fall. Every decision traces back to:
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 my-12 not-prose">
                  <div className="group border border-black/10 p-8 pt-10 rounded-[28px] bg-white shadow-sm hover:shadow-2xl hover:bg-black transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-bl-full group-hover:bg-white/10 transition-colors duration-500" />
                    <Cpu className="w-8 h-8 text-black mb-6 group-hover:text-white transition-colors duration-500 relative z-10" />
                    <div className="font-display text-7xl font-black text-black/5 absolute -top-4 -left-2 group-hover:text-white/5 transition-colors duration-500 pointer-events-none">01</div>
                    <div className="font-bold text-2xl text-black mb-2 relative z-10 group-hover:text-white transition-colors duration-500">Load paths</div>
                    <div className="text-[#525252] text-sm md:text-base font-medium relative z-10 group-hover:text-white/80 transition-colors duration-500">(What carries the weight?)</div>
                  </div>
                  
                  <div className="group border border-black/10 p-8 pt-10 rounded-[28px] bg-white shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full group-hover:bg-red-500/10 transition-colors duration-500" />
                    <ShieldAlert className="w-8 h-8 text-[#DC2626] mb-6 relative z-10" />
                    <div className="font-display text-7xl font-black text-black/5 absolute -top-4 -left-2 pointer-events-none">02</div>
                    <div className="font-bold text-2xl text-black mb-2 relative z-10">Failure modes</div>
                    <div className="text-[#525252] text-sm md:text-base font-medium relative z-10">(What breaks first?)</div>
                  </div>
                  
                  <div className="group border border-black/10 p-8 pt-10 rounded-[28px] bg-white shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full group-hover:bg-blue-500/10 transition-colors duration-500" />
                    <RefreshCw className="w-8 h-8 text-[#0551F1] mb-6 relative z-10" />
                    <div className="font-display text-7xl font-black text-black/5 absolute -top-4 -left-2 pointer-events-none">03</div>
                    <div className="font-bold text-2xl text-black mb-2 relative z-10">Cascading effects</div>
                    <div className="text-[#525252] text-sm md:text-base font-medium relative z-10">(If X fails, what else fails?)</div>
                  </div>
                  
                  <div className="group border border-black/10 p-8 pt-10 rounded-[28px] bg-white shadow-sm hover:shadow-2xl hover:bg-black transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-bl-full group-hover:bg-white/10 transition-colors duration-500" />
                    <MapPin className="w-8 h-8 text-black mb-6 group-hover:text-white transition-colors duration-500 relative z-10" />
                    <div className="font-display text-7xl font-black text-black/5 absolute -top-4 -left-2 group-hover:text-white/5 transition-colors duration-500 pointer-events-none">04</div>
                    <div className="font-bold text-2xl text-black mb-2 relative z-10 group-hover:text-white transition-colors duration-500">Single points of failure</div>
                    <div className="text-[#525252] text-sm md:text-base font-medium relative z-10 group-hover:text-white/80 transition-colors duration-500">(What can't we allow?)</div>
                  </div>
                </div>

                <p>
                  When I sat down to design the IOT Emergency system, I asked the same questions. 
                </p>
                <ul className="not-prose space-y-3 font-mono text-sm bg-black/5 p-8 rounded-2xl text-black">
                  <li>→ What if the IOT signal is delayed?</li>
                  <li>→ What if the dispatcher is on break?</li>
                  <li>→ What if the field technician is 2 hours away?</li>
                  <li>→ What if the passenger has a heart condition?</li>
                  <li>→ What if the power fails mid-rescue?</li>
                  <li>→ What if multiple emergencies happen simultaneously?</li>
                </ul>

                <blockquote className="text-4xl md:text-5xl font-display font-black text-black leading-[1.1] mt-16 border-l-8 border-black pl-8">
                  "Most designers design the happy path. I designed for the worst 5 minutes of someone's life."
                </blockquote>
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* THE PROBLEMS */}
        <Section theme="dark" className="py-24 md:py-32 overflow-hidden border-t border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <SectionHeading title="The Problem" subtitle="Unpacked from 6 weeks of qualitative research" isDark={true} />
              <p className="text-xl text-white/80 mb-16 max-w-2xl">
                Through stakeholder interviews with the IOT dispatch team, SWP rescue operators, and field technicians, I mapped four critical failures:
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { id: "1", title: "No Priority Signal", desc: "Every alert looked the same. A passenger trapped for 20 minutes got the same visual treatment as a routine sensor warning.", icon: Activity, color: "text-[#DC2626]" },
                  { id: "2", title: "Dispatch On Instinct", desc: "Operators picked the 'nearest' technician based on gut feel. No live location tracking. No workload visibility. Errors were frequent.", icon: MapPin, color: "text-[#E5B800]" },
                  { id: "3", title: "No Chain of Custody", desc: "Once a rescue was dispatched, coordination happened over WhatsApp. If the technician went silent — no one knew.", icon: ShieldAlert, color: "text-[#0551F1]" },
                  { id: "4", title: "No Learning Loop", desc: "Incident reports were written after the fact in Word documents. Pattern recognition was impossible. If a specific building had 8 incidents in 3 months — no one would notice.", icon: RefreshCw, color: "text-[#10B981]" },
                ].map((problem) => (
                  <div key={problem.id} className="glass-card-dark p-8 md:p-10 border-white/10 relative group hover:bg-white/5 transition-colors flex flex-col items-start shadow-xl rounded-3xl overflow-hidden cursor-default">
                    <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute -bottom-8 -right-8 font-display text-[120px] font-black text-white/5 transition-transform duration-500 group-hover:-translate-y-4 group-hover:-translate-x-4">0{problem.id}</div>
                    
                    <div className={`p-4 rounded-2xl bg-[#141414] border border-white/10 mb-8 shadow-inner ${problem.color} group-hover:scale-110 transition-transform duration-300 ease-out`}>
                      <problem.icon className="w-8 h-8" />
                    </div>
                    
                    <h3 className="font-display font-bold text-3xl text-white mb-4 relative z-10 tracking-tight">{problem.title}</h3>
                    <p className="text-[#A3A3A3] leading-relaxed relative z-10 text-lg group-hover:text-white/80 transition-colors">{problem.desc}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* THE PROCESS */}
        <Section theme="light" className="py-24 md:py-32">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <SectionHeading title="Systems Before Screens" subtitle="The Process" />
              
              <div className="space-y-24">
                
                {/* Step 1 */}
                <div className="grid lg:grid-cols-12 gap-12 border-t border-black/10 pt-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-mono text-xs font-bold text-[#A3A3A3] mb-4 tracking-widest">STEP 1</h3>
                    <h4 className="font-display font-black text-3xl">Failure Mode<br/>Analysis (FMEA)</h4>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-xl text-[#525252] mb-8">
                      Borrowed from aerospace design. I mapped every possible failure point in the emergency response chain. For each link, I asked: <strong>What breaks here? What's the worst case? What's the design response?</strong>
                    </p>
                    <InteractiveFMEA />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="grid lg:grid-cols-12 gap-12 border-t border-black/10 pt-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-mono text-xs font-bold text-[#A3A3A3] mb-4 tracking-widest">STEP 2</h3>
                    <h4 className="font-display font-black text-3xl">Multi-Actor<br/>Role Mapping</h4>
                  </div>
                  <div className="lg:col-span-8">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="border border-black/10 p-6 rounded-2xl bg-white">
                        <strong className="text-black block mb-2 text-lg">IOT Dispatcher</strong> 
                        <span className="text-[#525252]">Needs: Priority at a glance, live location, one-click dispatch.</span>
                      </div>
                      <div className="border border-black/10 p-6 rounded-2xl bg-white">
                        <strong className="text-black block mb-2 text-lg">SWP Operator</strong> 
                        <span className="text-[#525252]">Needs: Real-time comms, rescue protocol guidance, incident logging.</span>
                      </div>
                      <div className="border border-black/10 p-6 rounded-2xl bg-white">
                        <strong className="text-black block mb-2 text-lg">Field Technician</strong> 
                        <span className="text-[#525252]">Needs: Mobile-first simplicity, geo check-in, photo evidence, OTP validation.</span>
                      </div>
                      <div className="border border-black/10 p-6 rounded-2xl bg-white">
                        <strong className="text-black block mb-2 text-lg">Management</strong> 
                        <span className="text-[#525252]">Needs: Real-time dashboard, pattern tracking, compliance reporting.</span>
                      </div>
                    </div>
                    <p className="mt-8 font-bold text-2xl font-display">Four roles. Four different mental states. One integrated system.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="grid lg:grid-cols-12 gap-12 border-t border-black/10 pt-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-mono text-xs font-bold text-[#A3A3A3] mb-4 tracking-widest">STEP 3</h3>
                    <h4 className="font-display font-black text-3xl">Information<br/>Architecture First</h4>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-xl text-[#525252] mb-6">
                      Before touching Figma, I built the complete flow in FigJam. 3 rounds of stakeholder review at wireframe stage. 0 hi-fidelity until alignment was 100%.
                    </p>
                    <div className="font-mono text-sm bg-black text-white p-6 rounded-2xl leading-relaxed">
                      Alert arrives → Classification → Priority scoring → Dispatch decision → Technician assignment → Live tracking → Field resolution → Evidence capture → OTP confirmation → Management sync → Pattern analysis
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="grid lg:grid-cols-12 gap-12 border-t border-black/10 pt-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-mono text-xs font-bold text-[#A3A3A3] mb-4 tracking-widest">STEP 4</h3>
                    <h4 className="font-display font-black text-3xl">Design System<br/>(Traffic Light Logic)</h4>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-xl text-[#525252] mb-8">
                       Borrowed from aviation dashboards. No ambiguity. A 5-year veteran and a day-one hire read the screen identically.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-6 bg-white border border-black/10 p-6 rounded-2xl shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-[#DC2626] shadow-[0_0_15px_rgba(220,38,38,0.6)] shrink-0"></div>
                        <div className="text-lg"><strong className="text-black">RED</strong> — Active emergency. Human in lift. Time-critical. Max 3 on screen.</div>
                      </div>
                      <div className="flex items-center gap-6 bg-white border border-black/10 p-6 rounded-2xl shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-[#E5B800] shrink-0"></div>
                        <div className="text-lg"><strong className="text-black">YELLOW</strong> — System warning. Review within 1 hour.</div>
                      </div>
                      <div className="flex items-center gap-6 bg-white border border-black/10 p-6 rounded-2xl shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-[#10B981] shrink-0"></div>
                        <div className="text-lg"><strong className="text-black">GREEN</strong> — Resolved. Move to archive.</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="border border-black p-8 md:p-16 rounded-[40px] bg-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-bl-[100px] pointer-events-none"></div>
                  <h3 className="font-mono text-xs font-bold text-[#A3A3A3] mb-4 tracking-widest">STEP 5</h3>
                  <h4 className="font-display font-black text-4xl md:text-5xl mb-8">Design for the Worst 5 Minutes</h4>
                  <p className="text-2xl md:text-3xl text-black leading-relaxed font-medium">
                    Every interaction was stress-tested against this question: <br/><br/>
                    <span className="bg-black text-white px-3 py-1 rounded leading-loose">"If I had 30 seconds to act, would this design help or hurt me?"</span>
                  </p>
                  <p className="text-xl text-[#525252] mt-8 font-bold uppercase tracking-wider">
                    If the answer was "hurt" — the design died. No exceptions.
                  </p>
                </div>

              </div>
            </FadeUp>
          </div>
        </Section>

        {/* THE SOLUTION */}
        <Section theme="cream" className="py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <div className="text-center mb-24">
                <SectionHeading title="The Solution" subtitle="Five Key Screens of the Emergency Workflow" />
              </div>
            </FadeUp>

            <div className="space-y-32">
              {/* Screen 1 */}
              <FadeUp>
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-widest uppercase">Screen 1 — Single Pane of Glass</div>
                    <h3 className="font-display font-black text-4xl mb-4">Emergency Console</h3>
                    <div className="space-y-4 text-lg text-[#525252] leading-relaxed mb-8">
                      <p>The single pane of glass for the IOT team.</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Top strip:</strong> Active emergencies, red pulsing indicators, countdown timers (time since alert).</li>
                        <li><strong>Left panel:</strong> Alert queue, sorted by priority + time elapsed (priority breaks time ties).</li>
                        <li><strong>Center:</strong> Live map with color-coded alerts and technician locations.</li>
                        <li><strong>Right panel:</strong> Selected alert detail — customer info, lift model, building access.</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-black pl-6 bg-white p-6 rounded-r-xl shadow-sm">
                      <strong className="block text-black mb-2 uppercase text-sm font-bold tracking-widest">Design Decision</strong>
                      <p className="text-[#525252]">Used red sparingly. If everything is red, nothing is red. Only active emergencies get red treatment.</p>
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <AnnotatedImage 
                      alt="IOT Dispatch Console Dark Dashboard" 
                      isDark={true} 
                      src="/console.svg" 
                      aspect="auto"
                      annotations={[
                        { x: 15, y: 15, title: "Top Strip", text: "Visualizing only active anomalies, pulling immediate focus." },
                        { x: 80, y: 55, title: "Right Panel", text: "Selected alert context, lift models, and historical breakages." },
                        { x: 45, y: 40, title: "Live Map", text: "Global view of active technicians vs location anomalies." }
                      ]}
                    />
                  </div>
                </div>
              </FadeUp>

              {/* Screen 2 */}
              <FadeUp>
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7">
                    <AnnotatedImage 
                      alt="Live Location GPS Logic Map UI" 
                      src="/map.svg" 
                      aspect="auto" 
                      annotations={[
                        { x: 50, y: 50, title: "Algorithmic Suggestion", text: "System surfaces the highest-probability technician based on load, distance, and certification." }
                      ]}
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <div className="text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-widest uppercase">Screen 2 — Speed & Precision</div>
                    <h3 className="font-display font-black text-4xl mb-4">One-Click Dispatch</h3>
                    <p className="text-[#525252] text-lg leading-relaxed mb-6">
                      From alert received to technician dispatched in under 15 seconds.
                    </p>
                    <p className="text-[#525252] text-lg leading-relaxed mb-6">
                      System auto-suggests nearest available technician based on GPS proximity, current workload (0-3 scale), lift model certification, and historical resolution time.
                    </p>
                    <div className="bg-black/5 p-6 rounded-2xl">
                      <p className="text-black font-medium">Operator confirms with one click. SMS + app notification sent to technician. Map pin turns from red to amber (in-progress).</p>
                    </div>
                  </div>
                </div>
              </FadeUp>

              {/* Screen 3 */}
              <FadeUp>
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-widest uppercase">Screen 3 — Harsh Conditions</div>
                    <h3 className="font-display font-black text-4xl mb-4">Field Tech App</h3>
                    <p className="text-[#525252] text-lg leading-relaxed mb-6">
                      Designed for one hand, a gloved finger, and bright sun. Large tap targets (64px minimum), high-contrast typography, offline-first.
                    </p>
                    <div className="space-y-4 font-mono text-sm">
                      <div className="flex gap-4 items-start"><span className="text-[#A3A3A3]">1.</span><span>Accept alert → Auto-navigation starts</span></div>
                      <div className="flex gap-4 items-start"><span className="text-[#A3A3A3]">2.</span><span>Geo check-in at building → Timer starts</span></div>
                      <div className="flex gap-4 items-start"><span className="text-[#A3A3A3]">3.</span><span>Evidence upload (photo/video of lift state)</span></div>
                      <div className="flex gap-4 items-start"><span className="text-black font-bold">4.</span><span className="font-bold border-b border-black">OTP validation from passenger → Resolution</span></div>
                    </div>
                    <p className="mt-6 text-black font-bold">Every step timestamped. Every step auditable.</p>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <AnnotatedImage 
                      alt="Mobile App UI High Contrast" 
                      aspect="portrait" 
                      src="/mobile.svg" 
                      annotations={[
                        { x: 50, y: 85, title: "Gloved Interaction", text: "Minimum 64px tap targets for high-stress, physically constrained field conditions." },
                        { x: 50, y: 20, title: "High Contrast Core", text: "Optimized for bright outdoor sunlight or dark shaft environments." }
                      ]}
                    />
                  </div>
                </div>
              </FadeUp>

              {/* Screen 4 & 5 Grid */}
              <div className="grid md:grid-cols-2 gap-12 pt-12 border-t border-black/10">
                <FadeUp>
                  <div className="text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-widest uppercase">Screen 4</div>
                  <h3 className="font-display font-black text-3xl mb-4">SWP Operator Console</h3>
                  <p className="text-[#525252] text-lg leading-relaxed mb-6">
                    The operator speaking to the passenger through the lift intercom needs a specific cognitive load. Low mental load UI:
                  </p>
                  <ul className="list-disc pl-5 mb-8 text-[#525252] space-y-2">
                    <li>Passenger communication script</li>
                    <li>Real-time technician status</li>
                    <li>Incident log (auto-filling as events happen)</li>
                    <li>Emergency escalation button (always visible)</li>
                  </ul>
                  <div className="p-6 bg-white border border-black/10 rounded-2xl">
                     <strong className="block text-black mb-2 uppercase text-sm font-bold tracking-widest">Design Decision</strong>
                     <span className="text-[#525252]">Operators cannot multi-task during a live rescue. The UI does the remembering for them.</span>
                  </div>
                </FadeUp>

                <FadeUp delay={0.2}>
                  <div className="text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-widest uppercase">Screen 5</div>
                  <h3 className="font-display font-black text-3xl mb-4">Management Analytics</h3>
                  <p className="text-[#525252] text-lg leading-relaxed mb-6">
                    After every incident resolves, data flows here automatically. Patterns surfaced:
                  </p>
                  <ul className="list-disc pl-5 mb-8 text-[#525252] space-y-2">
                    <li>Buildings with repeated incidents</li>
                    <li>Technicians with consistent resolution times</li>
                    <li>Lift models with higher alert frequency</li>
                    <li>Average resolution time (trending)</li>
                  </ul>
                  <div className="p-6 bg-black text-white rounded-2xl">
                     <span className="text-xl font-display font-bold">What was invisible is now visible.</span>
                  </div>
                </FadeUp>
              </div>

            </div>
          </div>
        </Section>

        {/* DECISIONS THAT MATTERED */}
        <Section theme="dark" className="py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <div className="mb-20">
                <SectionHeading title="Decisions That Mattered" isDark={true} />
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Decision 1 — Red is Sacred", desc: "Only active trapped-passenger emergencies use red. Not 'review soon' alerts. Not warnings. Not errors. When red appears on screen, humans respond viscerally because they've been trained by every aviation and hospital UI ever built. Don't waste red." },
                  { title: "Decision 2 — Time Elapsed > Time Remaining", desc: "In emergencies, showing '3 minutes have passed' creates urgency. Showing '7 minutes remaining' creates complacency. Every emergency screen counts forward, not backward." },
                  { title: "Decision 3 — No Modals", desc: "Modals interrupt flow. If an operator is dispatching a rescue, they cannot be stopped by a 'Are you sure?' dialog. Confirmations are inline. Reversals are one-click undo." },
                  { title: "Decision 4 — Evidence Required", desc: "Every rescue requires photo evidence before OTP validation. Why? Legal defensibility. Pattern analysis. Insurance compliance. Not as friction — as systemic protection." },
                  { title: "Decision 5 — One-Hand Field UX", desc: "Field technicians often work in confined spaces. The mobile app was designed for one-hand use — every primary action in the bottom third of the screen." },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors shadow-2xl">
                    <h4 className="font-display font-black text-2xl text-white mb-4">{item.title}</h4>
                    <p className="text-lg text-[#A3A3A3] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* IMPACT */}
        <Section theme="light" className="py-24 md:py-32 border-b border-black/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
            <FadeUp>
              <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-8 uppercase">Impact (Safe Language)</div>
              <h2 className="font-display font-black text-5xl md:text-7xl mb-8 leading-[1.1]">The system is live.<br/>It is used daily.<br/>It handles real emergencies.</h2>
              <p className="text-xl text-[#525252] mb-12 max-w-2xl mx-auto">
                Specific metrics are confidential. This is a life-safety system for a private company. But what I can share:
              </p>

              <div className="inline-block p-8 md:p-14 border border-black/10 rounded-[40px] text-left bg-white shadow-2xl mt-4 w-full max-w-3xl">
                <ul className="space-y-6 text-xl md:text-2xl">
                  <li className="flex items-center justify-between border-b border-black/5 pb-4">
                    <span className="text-[#525252]">WhatsApp coordination</span>
                    <strong className="text-black font-mono tracking-tight">ELIMINATED</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-black/5 pb-4">
                    <span className="text-[#525252]">Paper incident reports</span>
                    <strong className="text-black font-mono tracking-tight">ELIMINATED</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-black/5 pb-4">
                    <span className="text-[#525252]">Dispatch decisions</span>
                    <strong className="text-black font-mono tracking-tight">STRUCTURED</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-black/5 pb-4">
                    <span className="text-[#525252]">Coordination chain</span>
                    <strong className="text-black font-mono tracking-tight">TRACEABLE</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-black/5 pb-4">
                    <span className="text-[#525252]">Pattern recognition</span>
                    <strong className="text-black font-mono tracking-tight">AUTOMATED</strong>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#525252]">Management tracking</span>
                    <strong className="text-black font-mono tracking-tight opacity-50">REAL-TIME</strong>
                  </li>
                </ul>
              </div>

              <div className="mt-16 text-2xl font-medium text-black">
                But every time a passenger in a Nibav lift presses that red button — the response chain that follows was designed by me.
                <br/><br/>
                <span className="font-display font-black text-3xl">That's the metric I optimise for.</span>
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* WHAT I LEARNED */}
        <Section theme="cream" className="py-24 md:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-8">
            <FadeUp>
              <SectionHeading title="What I Learned" />
              
              <div className="space-y-12">
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">1. The happy path is a lie.</h3>
                  <p className="text-lg text-[#525252]">Real systems live in the edge cases. Design for the worst 5 minutes.</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">2. Red is sacred.</h3>
                  <p className="text-lg text-[#525252]">Reserve your most powerful visual signals for the moments that truly matter.</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">3. Aerospace thinking transfers.</h3>
                  <p className="text-lg text-[#525252]">Failure modes, cascading effects, single points of failure — these concepts exist in every enterprise system.</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">4. Time elapsed beats time remaining.</h3>
                  <p className="text-lg text-[#525252]">Urgency is engineered into UI choices.</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">5. In life-safety design, beautiful is bonus.</h3>
                  <p className="text-lg text-[#525252] font-medium bg-white border border-black/10 inline-block px-4 py-2 mt-2 rounded">Clear is the job.</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </Section>

        {/* THE BIGGER STORY */}
        <Section theme="dark" className="py-32 md:py-48 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstracttech/1920/1080?blur=4')] opacity-10 bg-cover bg-center mix-blend-screen pointer-events-none" />
          <div className="max-w-3xl mx-auto px-4 sm:px-8 relative z-10">
            <FadeUp>
              <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-12 uppercase">The Bigger Story</div>
              <h3 className="font-display font-black text-4xl md:text-6xl text-white mb-12 leading-[1.2]">
                I didn't become a designer to push pixels.
              </h3>
              <div className="text-xl md:text-2xl text-[#A3A3A3] leading-relaxed space-y-8">
                <p>I became a designer because products shape behavior, and behavior shapes outcomes, and outcomes matter.</p>
                <p>The IOT Emergency System is one of 10 SaaS products I've designed as the sole designer at Nibav Lifts.</p>
                <p className="text-white text-3xl font-medium border-l-4 border-white pl-6 text-left my-16">
                  Every other product I've designed improves efficiency, conversion, or experience. <br/><br/>
                  This one keeps people from getting stuck in elevators.
                </p>
                <p className="font-display font-black text-5xl text-white text-left">That's the work I want to do.</p>
              </div>
            </FadeUp>
          </div>
        </Section>

        <Section theme="dark">
            <Contact />
        </Section>

      </main>
      <Footer />
    </div>
  );
}
