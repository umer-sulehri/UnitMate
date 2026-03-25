// src/app/converter/page.tsx
"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategorySidebar from "@/components/converter/CategorySidebar";
import ConverterPanel from "@/components/converter/ConverterPanel";
import CurrencyConverter from "@/components/converter/CurrencyConverter";
import HistoryPanel from "@/components/converter/HistoryPanel";
import { categories } from "@/lib/conversions";

function ConverterContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");
  const [activeCat, setActiveCat] = useState<string>(() => {
    if (catParam) {
      const found = categories.find(
        (c) => c.id === catParam || c.label.toLowerCase() === catParam.toLowerCase()
      );
      if (found) return found.id;
    }
    return "length";
  });

  // Mobile category tabs scrollable
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (catParam) {
      const found = categories.find(
        (c) => c.id === catParam || c.label.toLowerCase() === catParam.toLowerCase()
      );
      if (found) setActiveCat(found.id);
    }
  }, [catParam]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20 pb-8">
        {/* Mobile Category Tabs */}
        <div className="lg:hidden border-b border-white/[0.06] overflow-x-auto">
          <div className="flex gap-1 px-4 py-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`mobile-cat-${cat.id}`}
                onClick={() => setActiveCat(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCat === cat.id
                    ? "bg-brand-500/20 text-brand-300 border border-brand-500/30"
                    : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                }`}
              >
                <span>{getCatEmoji(cat.id)}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-6">
            {/* Left Sidebar — Desktop */}
            <aside className="hidden lg:block w-52 flex-shrink-0">
              <div className="sticky top-24">
                <div className="glass rounded-2xl p-3 border border-white/[0.07]">
                  <p className="text-xs text-white/30 uppercase tracking-wider font-medium px-2 mb-2">Categories</p>
                  <CategorySidebar activeId={activeCat} onChange={setActiveCat} />
                </div>
              </div>
            </aside>

            {/* Main Converter */}
            <div className="flex-1 min-w-0">
              <div className="max-w-xl mx-auto lg:mx-0">
                {activeCat === "currency" ? (
                  <CurrencyConverter />
                ) : (
                  <ConverterPanel
                    categoryId={activeCat}
                    onCategoryChange={setActiveCat}
                  />
                )}
              </div>
            </div>

            {/* Right Panel — History (Desktop) */}
            <aside className="hidden xl:block w-72 flex-shrink-0">
              <div className="sticky top-24">
                <div className="glass rounded-2xl p-4 border border-white/[0.07]">
                  <p className="text-xs text-white/30 uppercase tracking-wider font-medium mb-3">History</p>
                  <HistoryPanel />
                </div>
              </div>
            </aside>
          </div>

          {/* Mobile History Toggle */}
          <div className="xl:hidden mt-6">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="w-full flex items-center justify-between px-4 py-3 glass rounded-xl border border-white/[0.07] text-sm text-white/60 hover:text-white transition-all"
            >
              <div className="flex items-center gap-2">
                <span>🕐</span>
                <span>Conversion History</span>
              </div>
              <svg
                className={`transition-transform ${showHistory ? "rotate-180" : ""}`}
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {showHistory && (
              <div className="glass rounded-xl p-4 border border-white/[0.07] mt-2">
                <HistoryPanel />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function getCatEmoji(id: string): string {
  const map: Record<string, string> = {
    length: "📏", weight: "⚖️", volume: "🧪", temperature: "🌡️",
    speed: "🚀", time: "⏱️", area: "🗺️", data: "💾",
    energy: "⚡", pressure: "🌬️", currency: "💱",
  };
  return map[id] ?? "🔄";
}

export default function ConverterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin text-brand-400 w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
          <p className="text-white/40 text-sm">Loading converter...</p>
        </div>
      </div>
    }>
      <ConverterContent />
    </Suspense>
  );
}
