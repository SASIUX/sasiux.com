export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 text-white/50 py-12 px-4 sm:px-8 md:px-16 text-sm font-medium">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-white tracking-widest text-lg">SA</span>
          <span className="opacity-30">|</span>
          <span>© 2026 Sasitharan A · Chennai, India</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://linkedin.com/in/sasidesigns" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" target="_blank" className="hover:text-white transition-colors">Behance</a>
        </div>
      </div>
      <div className="text-center mt-12 text-[11px] opacity-50 font-mono">
        Designed and developed by Sasitharan. Built with intention, shipped with care.
      </div>
    </footer>
  );
}
