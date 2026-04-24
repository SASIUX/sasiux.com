import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Section, FadeUp } from "@/components/Section";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Users, Zap, GitBranch, Database, Layers } from "lucide-react";

function CaseStudyHeader() {
  return (
    <div className="relative min-h-[90vh] flex flex-col justify-end pb-12 pt-40 md:pt-48 md:pb-20 bg-[#0A0A0A] overflow-hidden text-white">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#0551F1]/20" />
      <div className="absolute top-40 right-0 w-[600px] h-[600px] bg-[#0551F1]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 w-full">
        <FadeUp>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-mono text-white/60 hover:text-white mb-12 transition-colors">
            ← Back to work
          </Link>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-mono font-medium">
            <span className="px-3 py-1 rounded bg-[#0551F1]/20 text-[#85B7EB] border border-[#0551F1]/40 font-bold tracking-wider">
              ENTERPRISE CRM
            </span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">B2B SAAS</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">2024—2025</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">SOLE DESIGNER</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-[96px] tracking-tight leading-[1.05] max-w-5xl mb-8">
            Replacing WhatsApp operations with intelligent multi-actor triage.
          </h1>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed mb-12">
            I designed EN Elevators' first-ever CRM from zero — orchestrating CS Agents,
            Regional Managers, and Field Technicians inside one system of record.
            Algorithmic priority scoring. RNR auto-closure. SOAPS API integration.
          </p>
        </FadeUp>

        <FadeUp delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 border-t border-white/10 pt-8 max-w-4xl">
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Client</div>
              <div className="text-white font-medium">EN Elevators</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Role</div>
              <div className="text-white font-medium">Sole Product Designer</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Duration</div>
              <div className="text-white font-medium">14 months</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Status</div>
              <div className="text-[#10B981] font-medium">Shipped V1</div>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

function Cover() {
  return (
    <Section theme="cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24">
        <FadeUp>
          <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-[#FAFAF9] border border-black/5 shadow-2xl">
            <img
              src="/nibavcrmdesign02.webp"
              alt="EN Elevators CRM Admin Portal"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-sm text-[#525252] mt-4 font-mono">CRM Admin · Multi-actor orchestration · Live ticket triage</p>
        </FadeUp>
      </div>
    </Section>
  );
}

function Context() {
  return (
    <Section theme="light">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp>
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Context</div>
          <h2 className="font-display font-black text-4xl md:text-5xl mb-10 leading-tight">
            Twelve roles. Two hundred technicians. Zero source of truth.
          </h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="space-y-6 text-lg text-[#525252] leading-relaxed">
            <p>
              EN Elevators — the enterprise B2B arm of Nibav Lifts — manages elevator
              installations and service across India. Behind every customer ticket, a
              dozen actors coordinate: CS Agents intake complaints, Regional Managers
              triage severity, Field Technicians execute, Finance tracks billing.
            </p>
            <p>
              For years, this ran on Excel, WhatsApp groups, and institutional memory.
              When I joined in 2024, the business was scaling faster than its operations
              could absorb. Tickets were slipping. Customers were escalating.
            </p>
            <p className="text-[#0A0A0A] font-medium border-l-4 border-[#0551F1] pl-6">
              Leadership didn't need prettier screens. They needed a system of record
              that could survive 10x growth.
            </p>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}

function TheProblem() {
  const problems = [
    { icon: <Users className="w-6 h-6" />, title: "No coordination spine", text: "CS Agents, Regional Managers, and Field Technicians worked in separate WhatsApp groups. No audit trail. No SLA visibility." },
    { icon: <Zap className="w-6 h-6" />, title: "Inconsistent priority", text: "Severity was decided by human judgment, differently in every region. Bengaluru P1 was Mumbai P3." },
    { icon: <Database className="w-6 h-6" />, title: "Disconnected from SOAPS", text: "Service operations lived in a separate API. Tickets couldn't update equipment records. Data was siloed." },
  ];

  return (
    <Section theme="cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="mb-16 max-w-3xl">
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Problem</div>
          <h2 className="font-display font-black text-4xl md:text-5xl leading-tight">
            The business was scaling. The operations weren't.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <FadeUp key={i} delay={0.1 + i * 0.1}>
              <div className="bg-white border border-black/10 rounded-2xl p-8 h-full shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0551F1]/10 text-[#0551F1] flex items-center justify-center mb-6">
                  {p.icon}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{p.title}</h3>
                <p className="text-[#525252] leading-relaxed">{p.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}

function TheApproach() {
  const phases = [
    {
      num: "01",
      title: "Map every actor.",
      body: "Two weeks shadowing CS Agents, Regional Managers, and Field Technicians. I emerged with a 12-role responsibility map showing who decides what, when, and with what information. This became the spine of every screen I designed.",
    },
    {
      num: "02",
      title: "Algorithmic triage.",
      body: "I replaced human judgment with a point-based Priority Calculator — severity + customer tier + SLA clock + equipment criticality. The algorithm auto-assigns P1/P2/P3 but keeps Regional Managers in the loop for overrides. Speed without removing human control.",
    },
    {
      num: "03",
      title: "RNR auto-closure + SOAPS.",
      body: "Resolved-No-Response tickets were eating 30% of queue capacity. I designed a 3-step customer reconfirmation flow that auto-closes safely. Then integrated with SOAPS API so every ticket action updates the operations system of record in real time.",
    },
    {
      num: "04",
      title: "A design system beneath it all.",
      body: "I built the Nibav Design System from zero — tokens, components, interaction patterns — so every future product (BOB, CSAT, Sales, Finance) would inherit consistency. WCAG 2.1 AA as a system-level standard, not a checkbox.",
    },
  ];

  return (
    <Section theme="light">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="mb-16 max-w-3xl">
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Approach</div>
          <h2 className="font-display font-black text-4xl md:text-5xl leading-tight">
            Four phases. Fourteen months. One system.
          </h2>
        </FadeUp>

        <div className="space-y-16 md:space-y-24">
          {phases.map((p, i) => (
            <FadeUp key={p.num} delay={i * 0.05}>
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start border-t border-black/10 pt-12">
                <div className="md:col-span-3">
                  <div className="font-display font-black text-6xl md:text-7xl text-[#0551F1]/30">
                    {p.num}
                  </div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display font-bold text-2xl md:text-3xl mb-4">{p.title}</h3>
                  <p className="text-lg text-[#525252] leading-relaxed max-w-2xl">{p.body}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}

function TheSystem() {
  return (
    <Section theme="dark">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="max-w-3xl mb-16">
          <div className="text-sm font-mono font-bold text-white/40 tracking-widest mb-6 uppercase">The System</div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white leading-tight">
            One token set. Ten products. Zero design debt.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Layers className="w-6 h-6" />, title: "Tokens", text: "Color, typography, spacing, elevation — all expressed as semantic tokens. One source. Ten consumers." },
            { icon: <GitBranch className="w-6 h-6" />, title: "Components", text: "50+ primitives covering buttons, forms, tables, overlays, empty states, status badges — all WCAG 2.1 AA by default." },
            { icon: <Zap className="w-6 h-6" />, title: "Motion", text: "A shared easing curve and three duration tokens. No product re-invents feedback timing." },
          ].map((x, i) => (
            <FadeUp key={i} delay={0.1 + i * 0.1}>
              <div className="bg-[#13161B] border border-white/10 rounded-2xl p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-[#0551F1]/20 text-[#85B7EB] flex items-center justify-center mb-6">
                  {x.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3">{x.title}</h3>
                <p className="text-white/60 leading-relaxed">{x.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}

function TheOutcome() {
  return (
    <Section theme="cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="max-w-3xl mb-20">
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Outcome</div>
          <h2 className="font-display font-black text-4xl md:text-5xl leading-tight">
            From WhatsApp chaos to a shared system of record.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {[
            { num: "12", label: "Actor roles unified" },
            { num: "14mo", label: "Solo design to V1" },
            { num: "0", label: "Design debt" },
            { num: "9+", label: "Products on the system" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="bg-white border border-black/10 rounded-2xl p-8">
                <div className="font-display font-black text-5xl md:text-6xl text-[#0551F1] mb-3">{s.num}</div>
                <div className="text-sm font-mono tracking-wider uppercase text-[#525252]">{s.label}</div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <div className="bg-[#0A0A0A] text-white rounded-3xl p-10 md:p-16 max-w-4xl">
            <div className="text-xs font-mono font-bold text-[#85B7EB] tracking-widest mb-6 uppercase">Changes on the ground</div>
            <ul className="space-y-4 text-lg md:text-xl">
              <li className="flex gap-4 items-start">
                <span className="text-[#10B981] font-bold mt-1">✓</span>
                <span>WhatsApp-based ops <span className="text-white/50">· eliminated</span></span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="text-[#10B981] font-bold mt-1">✓</span>
                <span>Priority decisions <span className="text-white/50">· algorithmically consistent across regions</span></span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="text-[#10B981] font-bold mt-1">✓</span>
                <span>SOAPS data <span className="text-white/50">· fully integrated, single source of truth</span></span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="text-[#10B981] font-bold mt-1">✓</span>
                <span>RNR tickets <span className="text-white/50">· 30% of queue capacity reclaimed</span></span>
              </li>
            </ul>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}

function WhatILearned() {
  return (
    <Section theme="dark">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32 text-center">
        <FadeUp>
          <div className="text-sm font-mono font-bold text-white/40 tracking-widest mb-8 uppercase">What I Learned</div>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white leading-tight mb-8">
            If you can't draw who decides what, you can't design the UI.
          </h2>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed">
            Designing enterprise software solo taught me that systems thinking beats pixel
            polish every time. The CRM's success didn't come from beautiful screens — it came
            from getting the actor-role map right in week three.
          </p>
        </FadeUp>
      </div>
    </Section>
  );
}

function NextProject() {
  return (
    <Section theme="light">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24">
        <FadeUp>
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-8 uppercase">Next Case Study</div>
          <Link
            to="/case-study/nibav-iot"
            className="group block bg-[#0A0A0A] text-white rounded-3xl p-10 md:p-16 hover:scale-[1.01] transition-transform duration-500"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="text-xs font-mono text-[#DC2626] tracking-widest mb-4 uppercase">Mission-Critical IOT</div>
                <h3 className="font-display font-black text-4xl md:text-5xl mb-4">
                  When design decisions save lives.
                </h3>
                <p className="text-white/60">Emergency response for Nibav IOT — where every UI decision is a life-safety decision.</p>
              </div>
              <motion.div
                className="text-6xl md:text-7xl text-white/20 group-hover:text-white transition-colors"
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                →
              </motion.div>
            </div>
          </Link>
        </FadeUp>
      </div>
    </Section>
  );
}

export function CrmCaseStudy() {
  return (
    <div className="relative selection:bg-[#0A0A0A] selection:text-white">
      <ScrollProgress />
      <Navbar />

      <main>
        <CaseStudyHeader />
        <Cover />
        <Context />
        <TheProblem />
        <TheApproach />
        <TheSystem />
        <TheOutcome />
        <WhatILearned />
        <NextProject />
        <Section theme="dark">
          <Contact />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
