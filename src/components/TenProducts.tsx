import { FadeUp } from "./Section";
import { Layers, Users, ShieldAlert, ChevronRight } from "lucide-react";

export function TenProducts() {
  const clusters = [
    {
      id: "01",
      icon: <Layers className="w-5 h-5" />,
      title: "Sales Operations",
      description: "Revenue & atomic foundations",
      accentColor: "text-[#E5B800]",
      bgAccent: "bg-[#E5B800]/20",
      items: [
        "Sales BDM/RSD/CH (offers & workflows)",
        "Sales Finsuit (incentive automation)",
        "Nibav Design System (token foundation)",
      ],
    },
    {
      id: "02",
      icon: <Users className="w-5 h-5" />,
      title: "Customer Ops",
      description: "Lifecycle & service coordination",
      accentColor: "text-[#0551F1]",
      bgAccent: "bg-[#0551F1]/20",
      items: [
        "CRM Admin (multi-actor platform)",
        "CRM CSAT (feedback measurement)",
        "CRM BOB (60-day customer journey)",
        "Finance (payment reconciliation)",
      ],
    },
    {
      id: "03",
      icon: <ShieldAlert className="w-5 h-5" />,
      title: "Safety & Learning",
      description: "Mission-critical response",
      accentColor: "text-[#DC2626]",
      bgAccent: "bg-[#DC2626]/20",
      items: [
        "IOT Emergency (life-safety dispatch)",
        "SWP Rescue Workflow (operator console)",
        "LMS (certification platform)",
      ],
    },
  ];

  return (
    <div className="py-32 lg:py-40 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto w-full">
      <div className="max-w-4xl mb-24 relative z-10">
        <FadeUp delay={0.1}>
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-4 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-white opacity-50 block animate-pulse"></span>
            BEYOND THE HERO CASE STUDIES
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl lg:text-[84px] leading-none tracking-tight text-white mb-6 text-balance">
            10 enterprise products. One designer.
          </h2>
          <p className="text-xl md:text-2xl text-[#A3A3A3] font-light max-w-2xl">
            Shipped end-to-end as the sole product designer at Nibav Lifts <span className="text-white font-medium">(2024–Present)</span>
          </p>
        </FadeUp>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {clusters.map((cluster, i) => (
          <FadeUp key={i} delay={0.2 + i * 0.1} className="h-full">
            <div className="group relative h-full bg-[#111111] border border-white/5 rounded-[32px] overflow-hidden hover:bg-[#151515] hover:border-white/10 transition-all duration-500 flex flex-col shadow-2xl">
              
              {/* Subtle accent glow on hover */}
              <div className={`absolute top-0 right-0 w-64 h-64 ${cluster.bgAccent} blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none rounded-full -translate-y-1/2 translate-x-1/3`} />
              
              <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                <div className="flex items-center justify-between mb-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 bg-black/50 shadow-inner ${cluster.accentColor} group-hover:scale-110 transition-transform duration-500 ease-out`}>
                    {cluster.icon}
                  </div>
                  <span className="font-mono text-xs font-bold tracking-widest text-white/20 group-hover:text-white/50 transition-colors">
                    UNIT—{cluster.id}
                  </span>
                </div>
                
                <h3 className="font-display font-black text-3xl md:text-4xl text-white mb-3 tracking-tight">{cluster.title}</h3>
                <p className="text-xs font-mono text-[#737373] uppercase tracking-widest mb-10 border-l-2 border-white/10 pl-3 leading-relaxed">{cluster.description}</p>
                
                <div className="mt-auto space-y-3">
                  {cluster.items.map((item, j) => (
                    <div 
                      key={j} 
                      className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 group/item cursor-default"
                    >
                      <ChevronRight className={`w-4 h-4 mt-0.5 opacity-40 group-hover/item:opacity-100 transition-opacity ${cluster.accentColor} shrink-0`} />
                      <span className="text-[#A3A3A3] text-sm font-medium leading-snug group-hover/item:text-white transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}
