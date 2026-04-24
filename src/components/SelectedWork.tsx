import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FadeUp } from "./Section";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

interface CaseStudyProps {
  index: string;
  total: string;
  primaryTag?: string;
  labels: string[];
  title: string;
  subtitle: string;
  body: string;
  capabilities: string[];
  impact: string[];
  ctaText?: string;
  ctaLink?: string;
  borderColor: string;
  layout: "left" | "right";
  awardBadge?: boolean;
  verificationLink?: string;
  imageAlt: string;
  imageSrc?: string;
}

function CaseStudy({
  index, total, primaryTag, labels, title, subtitle, body, capabilities, impact, ctaText, ctaLink, borderColor, layout, awardBadge, verificationLink, imageAlt, imageSrc
}: CaseStudyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mockupRef.current) return;
    const rect = mockupRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const yCoord = e.clientY - rect.top;
    
    const xPct = (x / rect.width) - 0.5;
    const yPct = (yCoord / rect.height) - 0.5;
    
    // Applying the transform dynamically
    mockupRef.current.style.transform = `perspective(1200px) rotateX(${-yPct * 8}deg) rotateY(${xPct * 8}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!mockupRef.current) return;
    // Removing the inline transform so the CSS transition handles the smooth return
    mockupRef.current.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  const finalImageSrc = imageSrc || `https://picsum.photos/seed/${imageAlt.replace(/\s/g,'')}/1200/900?blur=1`;

  const nextIndex = parseInt(index) + 1;
  const hasNext = nextIndex <= parseInt(total);

  return (
    <div 
      id={`case-study-${index}`}
      ref={containerRef}
      className={cn(
        "relative py-16 sm:py-24",
        "flex flex-col lg:flex-row gap-12 lg:gap-16 items-center",
        layout === "right" && "lg:flex-row-reverse"
      )}
    >
      <div 
        className="absolute top-0 left-0 right-0 h-1 opacity-20" 
        style={{ backgroundColor: borderColor }}
      />
      <div 
        className="absolute top-0 left-0 w-1/4 h-1" 
        style={{ backgroundColor: borderColor }}
      />

      <div className="flex-1 w-full flex flex-col items-start z-10">
        <FadeUp delay={0.1} className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-8 text-[10px] sm:text-xs font-mono font-medium tracking-tight">
          <span className="text-[#525252] mr-2">{`0${index} / 0${total}`}</span>
          
          {primaryTag && (
            <span 
              className="px-3 py-1 rounded bg-[#0A0A0A] text-white shadow-lg font-bold tracking-wider relative overflow-hidden"
              style={{ boxShadow: `0 4px 14px 0 ${borderColor}40` }}
            >
              {/* Subtle line indicator matching the brand color */}
              <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: borderColor }}></span>
              {primaryTag}
            </span>
          )}
          
          {labels.map(l => (
            <span key={l} className="px-2 py-1 rounded bg-black/5 text-[#0A0A0A] border border-black/5">{l}</span>
          ))}
        </FadeUp>

        <FadeUp delay={0.2}>
          <h3 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-4 leading-[1.05]">{title}</h3>
          <p className="text-xl sm:text-2xl text-[#0A0A0A] font-medium leading-tight mb-6 max-w-lg text-balance">{subtitle}</p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <p className="text-base sm:text-lg text-[#525252] leading-relaxed mb-8 max-w-xl">{body}</p>
        </FadeUp>
        
        {verificationLink && (
          <FadeUp delay={0.35} className="mb-8">
            <a href={`https://${verificationLink}`} target="_blank" className="text-[10px] sm:text-xs font-mono text-[#525252] hover:text-[#0A0A0A] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20">
              Verified: {verificationLink}
            </a>
          </FadeUp>
        )}

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 w-full max-w-xl mb-12">
          <FadeUp delay={0.4}>
            <h4 className="text-[10px] sm:text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-wider">CAPABILITIES</h4>
            <div className="flex flex-wrap gap-2">
              {capabilities.map(c => (
                <span key={c} className="px-3 py-1.5 rounded-full border border-black/10 text-[11px] sm:text-sm font-medium bg-[#FAFAF9]">{c}</span>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.5}>
            <h4 className="text-[10px] sm:text-xs font-mono font-bold text-[#A3A3A3] mb-4 tracking-wider">IMPACT</h4>
            <ul className="space-y-3">
              {impact.map((imp, i) => {
                const parts = imp.split("·");
                return (
                  <li key={i} className="text-xs sm:text-sm border-l-2 border-black/10 pl-3">
                    <span className="text-[#525252]">{parts[0]}</span>
                    {parts[1] && <span className="font-bold block text-[#0A0A0A] mt-0.5">{parts[1]}</span>}
                  </li>
                );
              })}
            </ul>
          </FadeUp>
        </div>

        <div className="flex items-center gap-6 w-full mt-auto">
          {ctaText && (
            <FadeUp delay={0.6}>
              {ctaLink ? (
                <Link 
                  to={ctaLink} 
                  onClick={() => trackEvent('case_study_click', { link: ctaLink })}
                  className="font-medium inline-flex items-center gap-2 border-b-2 border-black pb-1 hover:pr-4 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
                >
                  {ctaText}
                </Link>
              ) : (
                <a href="#" className="font-medium inline-flex items-center gap-2 border-b-2 border-black pb-1 hover:pr-4 transition-all duration-300">
                  {ctaText}
                </a>
              )}
            </FadeUp>
          )}

          {/* Smooth Scroll Navigation to Next Case Study */}
          {hasNext && (
            <FadeUp delay={0.7} className="ml-auto hidden sm:block">
              <a 
                href={`#case-study-${nextIndex}`} 
                onClick={() => trackEvent('case_study_scroll_next')}
                aria-label="Scroll to next case study"
                className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black/40 hover:text-black hover:border-black/30 hover:bg-black/5 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/20"
              >
                <motion.span 
                  animate={{ y: [0, 3, 0] }} 
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  ↓
                </motion.span>
              </a>
            </FadeUp>
          )}
        </div>
      </div>

      <div className="flex-[1.2] w-full relative perspective-[1200px]">
        <FadeUp delay={0.2} y={100} className="w-full h-full relative z-10">
          {ctaLink ? (
            <Link to={ctaLink} onClick={() => trackEvent('case_study_image_click', { link: ctaLink })} className="block cursor-none outline-none focus-visible:ring-4 focus-visible:ring-[#0A0A0A]/20 rounded-3xl">
              <div 
                ref={mockupRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FAFAF9] border border-black/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] group hover:-translate-y-2 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform transform-gpu ring-0 hover:ring-4 ring-offset-2 ring-offset-[#FAFAF9]"
                style={{ transformStyle: "preserve-3d", "--tw-ring-color": `${borderColor}40` } as React.CSSProperties}
              >
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10 pointer-events-none">
                  <div className="glass-card-dark text-white px-6 py-3 font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-2xl">
                    View Case Study <span className="text-xl leading-none">→</span>
                  </div>
                </div>
                {/* Image moving opposite to the container parallax to create deep 3D sliding effect */}
                <motion.div style={{ y }} className="absolute inset-[-15%] w-[130%] h-[130%] pointer-events-none bg-gradient-to-br from-[#FAFAF9] to-[#F1F1F0] flex items-center justify-center p-8 lg:p-12">
                  <img 
                    src={finalImageSrc} 
                    alt={imageAlt}
                    className="w-full h-auto object-contain rounded-xl shadow-[0_10px_30px_-5px_rgba(0,0,0,0.2)] group-hover:scale-105 group-hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.3)] transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
                
                {awardBadge && (
                  <div className="absolute top-6 right-6 glass-card-light px-4 py-2 font-bold text-sm border-[#E5B800] text-[#0A0A0A] shadow-xl flex items-center gap-2 pointer-events-none z-30 transform translate-z-10">
                    <span>🏆</span> GOOGLE PLAY BEST APP 2023
                  </div>
                )}
              </div>
            </Link>
          ) : (
            <div 
              ref={mockupRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FAFAF9] border border-black/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] group hover:-translate-y-2 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform transform-gpu ring-0 hover:ring-4 ring-offset-2 ring-offset-[#FAFAF9]"
              style={{ transformStyle: "preserve-3d", "--tw-ring-color": `${borderColor}40` } as React.CSSProperties}
            >
              <motion.div style={{ y }} className="absolute inset-[-15%] w-[130%] h-[130%] pointer-events-none bg-gradient-to-br from-[#FAFAF9] to-[#F1F1F0] flex items-center justify-center p-8 lg:p-12">
                <img 
                  src={finalImageSrc} 
                  alt={imageAlt}
                  className="w-full h-auto object-contain rounded-xl shadow-[0_10px_30px_-5px_rgba(0,0,0,0.2)] group-hover:scale-105 group-hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.3)] transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              
              {awardBadge && (
                <div className="absolute top-6 right-6 glass-card-light px-4 py-2 font-bold text-sm border-[#E5B800] text-[#0A0A0A] shadow-xl flex items-center gap-2 pointer-events-none z-30 transform translate-z-10">
                  <span>🏆</span> GOOGLE PLAY BEST APP 2023
                </div>
              )}
            </div>
          )}
        </FadeUp>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <div className="py-32 lg:py-40 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto w-full relative" id="work">
      <FadeUp className="mb-24">
        <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-4">SELECTED WORK</div>
        <h2 className="font-display font-black text-5xl md:text-7xl tracking-tight text-balance">Products that carry real weight.</h2>
      </FadeUp>

      <div className="space-y-40 sm:space-y-48">
        <CaseStudy 
          index="1"
          total="3"
          layout="left"
          borderColor="#DC2626"
          primaryTag="MISSION-CRITICAL IOT"
          labels={["B2B SAAS", "2024"]}
          title="When Design Decisions Save Lives"
          subtitle="Designing emergency response for Nibav IOT — where every UI decision is a life-safety decision."
          body="Most UX designers worry about bounce rate. I designed a system where the bounce is a person trapped in a malfunctioning lift. Applied aerospace failure-mode analysis to design the complete emergency response chain — from IOT signal receipt to dispatch to field resolution. 4 actors. 5 screens. Zero ambiguity in a life-threatening moment."
          capabilities={["FMEA Analysis", "Multi-actor system", "Mobile-first field app", "Traffic-light UI"]}
          impact={["WhatsApp coordination · ELIMINATED", "Paper reports · DIGITISED", "Response chain · FULLY AUDITABLE"]}
          ctaText="Read the full case study →"
          ctaLink="/case-study/nibav-iot"
          imageAlt="Emergency Dispatch Console Interface"
          imageSrc="/nibaviotdesign01.webp"
        />

        <CaseStudy 
          index="2"
          total="3"
          layout="right"
          borderColor="#0551F1"
          primaryTag="ENTERPRISE CRM"
          labels={["B2B", "2024"]}
          title="CRM Admin Portal"
          subtitle="Replacing WhatsApp operations with intelligent multi-actor triage."
          body="Designed the company's first-ever CRM from zero — orchestrating CS Agents, Regional Managers, and Field Technicians inside one intelligent system. Built algorithmic priority scoring, RNR auto-closure logic, and SOAPS API integration."
          capabilities={["Algorithmic Triage", "3-Actor Orchestration", "SOAPS API Integration", "Split-screen Detail"]}
          impact={["WhatsApp ops · ELIMINATED", "Priority bias · REMOVED", "Response workflow · STRUCTURED"]}
          ctaText="Read the full case study →"
          ctaLink="/case-study/crm-admin"
          imageAlt="CRM Dashboard Admin Portal"
          imageSrc="/nibavcrmdesign02.webp"
        />

        <CaseStudy 
          index="3"
          total="3"
          layout="left"
          borderColor="#E5B800"
          awardBadge={true}
          primaryTag="CONSUMER SOCIAL"
          labels={["10L+ DOWNLOADS", "2020–2023"]}
          title="Pepul Social Platform"
          subtitle="Senior UX Designer during Google Play's Best App For Fun 2023 win."
          body="Led the complete UX architecture overhaul of Pepul — rebuilding information architecture, engineering interest-based content loops, and redesigning auth flows. Launched PepulNow dual-camera feature on iOS and Android simultaneously. The platform went on to win Google Play's 'Best App For Fun 2023' award."
          verificationLink="play.google.com/store/apps/details?id=com.pepul.socialnetworking"
          capabilities={["Consumer UX at Scale", "Social Loops", "Dual-Camera Launch", "Auth Flow Redesign"]}
          impact={["🏆 Google Play Best App · 2023", "10L+ downloads · 4.2★ rating", "9,000+ user reviews"]}
          ctaText="Read the full case study →"
          ctaLink="/case-study/pepul"
          imageAlt="Pepul Social Platform Mobile App"
          imageSrc="/pepulsocialplatform.webp"
        />
      </div>
    </div>
  );
}
