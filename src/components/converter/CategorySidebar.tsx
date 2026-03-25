// src/components/converter/CategorySidebar.tsx
"use client";
import { categories } from "@/lib/conversions";

const ICONS: Record<string, React.ReactNode> = {
  ruler: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20M2 12l4-4M2 12l4 4M22 12l-4-4M22 12l-4 4"/></svg>,
  weight: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"/></svg>,
  droplets: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>,
  thermometer: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>,
  gauge: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>,
  timer: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/></svg>,
  grid: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>,
  "hard-drive": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>,
  zap: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  activity: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  banknote: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>,
};

const COLOR_MAP: Record<string, string> = {
  length: "from-blue-500 to-cyan-400",
  weight: "from-green-500 to-emerald-400",
  volume: "from-cyan-500 to-teal-400",
  temperature: "from-orange-500 to-amber-400",
  speed: "from-purple-500 to-violet-400",
  time: "from-pink-500 to-rose-400",
  area: "from-indigo-500 to-blue-400",
  data: "from-slate-400 to-gray-300",
  energy: "from-yellow-500 to-amber-400",
  pressure: "from-red-500 to-orange-400",
  currency: "from-emerald-500 to-green-400",
};

interface Props {
  activeId: string;
  onChange: (id: string) => void;
}

export default function CategorySidebar({ activeId, onChange }: Props) {
  return (
    <aside className="flex flex-col gap-1 w-full">
      {categories.map((cat) => {
        const isActive = cat.id === activeId;
        return (
          <button
            key={cat.id}
            id={`cat-${cat.id}`}
            onClick={() => onChange(cat.id)}
            className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left group ${
              isActive
                ? "category-pill-active text-white border border-brand-500/30"
                : "text-white/50 hover:text-white/80 hover:bg-white/[0.04] border border-transparent"
            }`}
          >
            <span
              className={`w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? `bg-gradient-to-br ${COLOR_MAP[cat.id]} shadow-lg text-white`
                  : "bg-white/[0.06] text-white/40 group-hover:bg-white/[0.09] group-hover:text-white/60"
              }`}
            >
              {ICONS[cat.icon] || <span className="text-base">•</span>}
            </span>
            <span className="flex-1 truncate">{cat.label}</span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
            )}
          </button>
        );
      })}
    </aside>
  );
}
