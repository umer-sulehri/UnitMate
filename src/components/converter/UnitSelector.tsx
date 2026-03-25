// src/components/converter/UnitSelector.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import { UnitDef } from "@/types";

interface Props {
  units: UnitDef[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  id?: string;
}

export default function UnitSelector({ units, value, onChange, label, id }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const selected = units.find((u) => u.id === value);
  const filtered = units.filter(
    (u) =>
      u.label.toLowerCase().includes(search.toLowerCase()) ||
      u.symbol.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref} id={id}>
      <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">{label}</p>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 glass rounded-xl border border-white/[0.08] hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-200 text-left group"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-md flex-shrink-0">
            {selected?.symbol ?? "—"}
          </span>
          <span className="text-sm text-white truncate font-medium">{selected?.label ?? "Select unit"}</span>
        </div>
        <svg
          className={`flex-shrink-0 text-white/30 group-hover:text-white/60 transition-all duration-200 ${open ? "rotate-180" : ""}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-white/[0.1] shadow-2xl shadow-black/50 overflow-hidden">
          {/* Search */}
          <div className="p-2 border-b border-white/[0.07]">
            <input
              type="text"
              placeholder="Search units..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full bg-white/5 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none border border-white/[0.08] focus:border-brand-500/40"
            />
          </div>
          {/* Options */}
          <div className="max-h-52 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <p className="px-4 py-3 text-sm text-white/30 text-center">No results</p>
            ) : (
              filtered.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => { onChange(unit.id); setOpen(false); setSearch(""); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/[0.06] transition-colors duration-150 text-left ${
                    unit.id === value ? "bg-brand-500/10 text-brand-300" : "text-white/70"
                  }`}
                >
                  <span className="text-xs font-mono text-brand-400/80 w-10 flex-shrink-0">{unit.symbol}</span>
                  <span className="flex-1">{unit.label}</span>
                  {unit.id === value && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
