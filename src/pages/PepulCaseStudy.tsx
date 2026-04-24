import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Section, FadeUp } from "@/components/Section";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Users, Heart, Film, Compass, Star } from "lucide-react";

function CaseStudyHeader() {
  return (
    <div className="relative min-h-[90vh] flex flex-col justify-end pb-12 pt-40 md:pt-48 md:pb-20 bg-[#0A0A0A] overflow-hidden text-white">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#E5B800]/15" />
      <div className="absolute top-40 right-0 w-[600px] h-[600px] bg-[#E5B800]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 w-full">
        <FadeUp>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-mono text-white/60 hover:text-white mb-12 transition-colors">
            ← Back to work
          </Link>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-mono font-medium">
            <span className="px-3 py-1 rounded bg-[#E5B800]/20 text-[#FAC775] border border-[#E5B800]/40 font-bold tracking-wider flex items-center gap-2">
              🏆 GOOGLE PLAY BEST APP · 2023
            </span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">CONSUMER SOCIAL</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">2020—2023</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">10L+ DOWNLOADS</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-[96px] tracking-tight leading-[1.05] max-w-5xl mb-8">
            Senior UX Designer during Google Play's Best App For Fun 2023 win.
          </h1>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed mb-12">
            I led the complete UX architecture overhaul of Pepul — rebuilding information
            architecture, engineering interest-based content loops, and redesigning auth
            flows. Launched PepulNow dual-camera feature on iOS and Android simultaneously.
            The platform went on to win Google Play's Best App For Fun 2023.
          </p>
        </FadeUp>

        <FadeUp delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 border-t border-white/10 pt-8 max-w-4xl">
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Company</div>
              <div className="text-white font-medium">Pepul Tech</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Role</div>
              <div className="text-white font-medium">Senior UX Designer</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Rating</div>
              <div className="text-white font-medium">4.2★ · 9,000+ reviews</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-2">Platforms</div>
              <div className="text-white font-medium">iOS + Android</div>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

function Context() {
  return (
    <Section theme="light">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp>
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Context</div>
          <h2 className="font-display font-black text-4xl md:text-5xl mb-10 leading-tight">
            Can a regional social platform actually compete?
          </h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="space-y-6 text-lg text-[#525252] leading-relaxed">
            <p>
              Pepul launched as an India-first social platform in a market dominated
              by Instagram, TikTok, and Snapchat. The bet: deep regional-language support
              and interest-based communities would give users a reason to stay that global
              apps couldn't match.
            </p>
            <p>
              By 2020 the platform had reach, but the product had drift. Screens layered on
              screens. The onboarding was 11 steps. The feed surfaced noise. Engagement
              curves plateaued. The team needed a designer who could rebuild the UX from
              the architecture outward, not paint over the cracks.
            </p>
            <p className="text-[#0A0A0A] font-medium border-l-4 border-[#E5B800] pl-6">
              I joined to do exactly that. Three years later, the app won Google Play's
              Best App For Fun 2023.
            </p>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}

function TheProblem() {
  const problems = [
    { icon: <Compass className="w-6 h-6" />, title: "Onboarding friction", text: "11-step onboarding. Half the sign-ups dropped before the home feed. No fast path to the core loop." },
    { icon: <Film className="w-6 h-6" />, title: "Noisy feed", text: "Chronological feed with no interest signal. Users saw content they didn't care about and bounced." },
    { icon: <Heart className="w-6 h-6" />, title: "Unclear value", text: "No differentiating feature that made Pepul feel different from the global social apps users already had." },
  ];

  return (
    <Section theme="cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="mb-16 max-w-3xl">
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Problem</div>
          <h2 className="font-display font-black text-4xl md:text-5xl leading-tight">
            Users arrived. They didn't stay.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <FadeUp key={i} delay={0.1 + i * 0.1}>
              <div className="bg-white border border-black/10 rounded-2xl p-8 h-full shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#E5B800]/15 text-[#B8860B] flex items-center justify-center mb-6">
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
      title: "Rebuild the IA from scratch.",
      body: "I went back to first principles and mapped every screen, every state, every navigation path. I collapsed 11 onboarding steps into 3. Moved identity setup to post-first-session. Removed 40% of the navigation surface area. The new IA had one goal: get the user to the first piece of content they love, fast.",
    },
    {
      num: "02",
      title: "Engineer interest-based content loops.",
      body: "I designed an interest-selection flow that fed directly into the feed algorithm. Users pick 5+ interests during onboarding, the feed surfaces matching content from their first session, and every interaction (watch-time, like, share, skip) tunes the signal. Retention curves stopped flattening at day 3.",
    },
    {
      num: "03",
      title: "Ship PepulNow — a proprietary differentiator.",
      body: "I led end-to-end design for PepulNow, a dual-camera feature (front + back simultaneously) that launched iOS and Android in the same release cycle. Pixel-perfect native behavior on both platforms. The feature became the single most talked-about thing about the app in reviews.",
    },
    {
      num: "04",
      title: "Redesign authentication.",
      body: "I rebuilt the auth stack around phone-first OTP with social-login fallbacks. Sign-up time dropped below 30 seconds for phone users. Recovery flows that previously required support tickets became self-serve. Hundreds of tickets per week quietly disappeared.",
    },
  ];

  return (
    <Section theme="light">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp className="mb-16 max-w-3xl">
          <div className="text-sm font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">The Approach</div>
          <h2 className="font-display font-black text-4xl md:text-5xl leading-tight">
            Four focused bets. Three years. One award.
          </h2>
        </FadeUp>

        <div className="space-y-16 md:space-y-24">
          {phases.map((p, i) => (
            <FadeUp key={p.num} delay={i * 0.05}>
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start border-t border-black/10 pt-12">
                <div className="md:col-span-3">
                  <div className="font-display font-black text-6xl md:text-7xl text-[#E5B800]/40">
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

function TheAward() {
  return (
    <Section theme="dark">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-16 py-24 md:py-32">
        <FadeUp>
          <div className="bg-gradient-to-br from-[#E5B800]/20 via-[#0A0A0A] to-[#0A0A0A] border border-[#E5B800]/30 rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E5B800]/10 blur-[120px] rounded-full" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl">🏆</span>
                <span className="text-sm font-mono font-bold text-[#FAC775] tracking-widest uppercase">
                  Google Play Awards · 2023
                </span>
              </div>

              <h2 className="font-display font-black text-4xl md:text-6xl text-white leading-[1.05] max-w-3xl mb-8">
                Best App For Fun · 2023 · India
              </h2>

              <p className="text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed mb-10">
                A national-level recognition from Google for exceptional user experience
                and product quality. I was on the core product design team during the win.
              </p>

              <a
                href="https://play.google.com/store/apps/details?id=com.pepul.socialnetworking"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-white border-b-2 border-white/40 pb-1 hover:border-white transition-colors font-medium"
              >
                Verify on Google Play Store
                <span>↗</span>
              </a>
            </div>
          </div>
        </FadeUp>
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
            A regional app that earned national recognition.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {[
            { num: "10L+", label: "Downloads" },
            { num: "4.2★", label: "Play Store rating" },
            { num: "9K+", label: "Reviews" },
            { num: "1", label: "Google Play Award" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="bg-white border border-black/10 rounded-2xl p-8">
                <div className="font-display font-black text-5xl md:text-6xl text-[#B8860B] mb-3">{s.num}</div>
                <div className="text-sm font-mono tracking-wider uppercase text-[#525252]">{s.label}</div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <div className="bg-[#0A0A0A] text-white rounded-3xl p-10 md:p-16 max-w-4xl">
            <div className="text-xs font-mono font-bold text-[#FAC775] tracking-widest mb-6 uppercase">Product impact</div>
            <ul className="space-y-4 text-lg md:text-xl">
              <li className="flex gap-4 items-start">
                <Star className="w-5 h-5 text-[#FAC775] mt-1 flex-shrink-0" />
                <span>Onboarding drop-off <span className="text-white/50">· significantly reduced via 3-step flow</span></span>
              </li>
              <li className="flex gap-4 items-start">
                <Users className="w-5 h-5 text-[#FAC775] mt-1 flex-shrink-0" />
                <span>Time-on-platform <span className="text-white/50">· reported growth post-launch by product team</span></span>
              </li>
              <li className="flex gap-4 items-start">
                <Film className="w-5 h-5 text-[#FAC775] mt-1 flex-shrink-0" />
                <span>PepulNow dual-camera <span className="text-white/50">· shipped pixel-perfect on iOS + Android same release</span></span>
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
            Consumer scale is earned in the first 60 seconds.
          </h2>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed">
            Enterprise tolerates friction. Consumer does not. At Pepul I learned that the
            difference between a platform with 10L downloads and a platform with 10K is
            often one screen in the onboarding flow. Ship, measure, cut.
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
            to="/case-study/crm-admin"
            className="group block bg-[#0A0A0A] text-white rounded-3xl p-10 md:p-16 hover:scale-[1.01] transition-transform duration-500"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="text-xs font-mono text-[#85B7EB] tracking-widest mb-4 uppercase">Enterprise CRM</div>
                <h3 className="font-display font-black text-4xl md:text-5xl mb-4">
                  Replacing WhatsApp ops with multi-actor triage.
                </h3>
                <p className="text-white/60">Twelve roles unified. Two hundred technicians. One system of record.</p>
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

export function PepulCaseStudy() {
  return (
    <div className="relative selection:bg-[#0A0A0A] selection:text-white">
      <ScrollProgress />
      <Navbar />

      <main>
        <CaseStudyHeader />
        <Context />
        <TheProblem />
        <TheApproach />
        <TheAward />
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
