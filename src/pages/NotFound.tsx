import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function NotFound() {
  return (
    <div className="relative selection:bg-[#0A0A0A] selection:text-white bg-[#0A0A0A] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-32">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-xs font-mono font-bold text-[#A3A3A3] tracking-widest mb-6 uppercase">
              Error 404
            </div>
            <h1 className="font-display font-black text-6xl md:text-8xl text-white leading-[1.05] mb-8 tracking-tight">
              This page slipped the audit.
            </h1>
            <p className="text-lg text-white/60 mb-12 leading-relaxed max-w-lg mx-auto">
              The link is broken or the page has moved. Nothing got lost — just took a wrong turn.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="bg-white text-black px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:scale-105 transition-transform"
              >
                Back to home
              </Link>
              <Link
                to="/#work"
                className="bg-transparent text-white border border-white/30 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/50 transition-all"
              >
                See the work
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
