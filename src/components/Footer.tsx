// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-20 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-brand-gradient flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
              <path d="M21 8V5a2 2 0 0 0-2-2h-3"/>
              <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
              <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-gradient">UnitMate</span>
        </div>
        <p className="text-xs text-white/30">
          © {new Date().getFullYear()} UnitMate · Convert Anything, Instantly
        </p>
        <div className="flex items-center gap-1">
          <div className="pulse-dot" />
          <span className="text-xs text-white/40 ml-1">Live exchange rates</span>
        </div>
      </div>
    </footer>
  );
}
