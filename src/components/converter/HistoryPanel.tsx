// src/components/converter/HistoryPanel.tsx
"use client";
import { useHistory } from "@/hooks/useHistory";
import { formatNumber } from "@/lib/utils";

const CATEGORY_EMOJI: Record<string, string> = {
  length: "📏", weight: "⚖️", volume: "🧪", temperature: "🌡️",
  speed: "🚀", time: "⏱️", area: "🗺️", data: "💾",
  energy: "⚡", pressure: "🌬️", currency: "💱",
};

export default function HistoryPanel() {
  const { history, clearHistory } = useHistory();

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center mb-3 text-2xl">🕐</div>
        <p className="text-sm font-medium text-white/50">No conversions yet</p>
        <p className="text-xs text-white/25 mt-1">Your history will appear here</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Recent Conversions</p>
        <button
          onClick={clearHistory}
          className="text-xs text-white/25 hover:text-red-400 transition-colors duration-200"
        >
          Clear all
        </button>
      </div>
      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            className="glass rounded-xl p-3 border border-white/[0.06] group hover:border-white/[0.1] transition-all duration-200"
          >
            <div className="flex items-start gap-2">
              <span className="text-base flex-shrink-0 mt-0.5">
                {CATEGORY_EMOJI[item.category] ?? "🔄"}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 text-xs text-white/70 font-mono">
                  <span className="font-bold text-white">{formatNumber(item.fromValue)}</span>
                  <span className="text-white/40">{item.fromUnit}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-400">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                  <span className="font-bold text-brand-300">{formatNumber(item.toValue)}</span>
                  <span className="text-white/40">{item.toUnit}</span>
                </div>
                <p className="text-xs text-white/25 mt-0.5 capitalize">{item.category}</p>
              </div>
              <span className="text-xs text-white/20 flex-shrink-0">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
