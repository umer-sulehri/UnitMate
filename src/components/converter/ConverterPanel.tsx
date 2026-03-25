// src/components/converter/ConverterPanel.tsx
"use client";
import { useState, useCallback } from "react";
import { useConverter } from "@/hooks/useConverter";
import { useHistory } from "@/hooks/useHistory";
import { convertUnit } from "@/lib/conversions";
import UnitSelector from "./UnitSelector";
import { formatNumber } from "@/lib/utils";

interface Props {
  categoryId: string;
  onCategoryChange: (id: string) => void;
}

export default function ConverterPanel({ categoryId, onCategoryChange }: Props) {
  const {
    fromUnitId, setFromUnitId, toUnitId, setToUnitId,
    inputValue, setInputValue, formattedResult, formula,
    category, fromUnit, toUnit, handleSwap, setCategoryId,
  } = useConverter(categoryId);
  const { addEntry } = useHistory();
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);

  // Sync category from parent
  const handleCategoryChange = useCallback((id: string) => {
    setCategoryId(id);
    onCategoryChange(id);
  }, [setCategoryId, onCategoryChange]);

  // Suppress unused warning
  void handleCategoryChange;

  const numericInput = parseFloat(inputValue) || 0;
  const numericResult = parseFloat(formattedResult.replace(/,/g, "")) || 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedResult).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSwapAnim = () => {
    setSwapping(true);
    setTimeout(() => setSwapping(false), 400);
    handleSwap();
    if (fromUnit && toUnit) {
      addEntry({
        category: categoryId,
        fromUnit: fromUnit.symbol,
        toUnit: toUnit.symbol,
        fromValue: numericInput,
        toValue: numericResult,
      });
    }
  };

  const handleConvert = () => {
    if (fromUnit && toUnit) {
      addEntry({
        category: categoryId,
        fromUnit: fromUnit.symbol,
        toUnit: toUnit.symbol,
        fromValue: numericInput,
        toValue: numericResult,
      });
    }
  };

  if (!category) return null;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">{category.label} Converter</h2>
          <p className="text-xs text-white/40 mt-0.5">{category.units.length} units available</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/30 bg-white/[0.04] px-3 py-1.5 rounded-full border border-white/[0.06]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          Instant
        </div>
      </div>

      {/* Input Panel */}
      <div className="glass rounded-2xl p-5 border border-white/[0.08] space-y-4">
        <UnitSelector
          id="from-unit-selector"
          units={category.units}
          value={fromUnitId}
          onChange={setFromUnitId}
          label="From Unit"
        />
        <div>
          <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Value</p>
          <div className="relative">
            <input
              id="converter-input-field"
              type="number"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); handleConvert(); }}
              placeholder="Enter value..."
              className="w-full converter-input rounded-xl px-4 py-4 text-2xl font-bold text-white placeholder-white/20 font-mono pr-20"
            />
            {fromUnit && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-brand-400 bg-brand-500/10 px-2 py-1 rounded-lg">
                {fromUnit.symbol}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex items-center justify-center">
        <button
          id="swap-btn"
          onClick={handleSwapAnim}
          className={`group relative flex items-center gap-2 px-5 py-2.5 glass rounded-full border border-white/[0.1] hover:border-brand-500/40 hover:bg-brand-500/10 text-white/60 hover:text-white transition-all duration-200 font-medium text-sm ${swapping ? "scale-95" : "hover:scale-105"
            }`}
        >
          <svg
            className={`transition-transform duration-400 ${swapping ? "rotate-180" : ""}`}
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          Swap Units
        </button>
      </div>

      {/* Result Panel */}
      <div className="glass rounded-2xl p-5 border border-brand-500/20 bg-gradient-to-br from-brand-500/5 to-violet-500/5 space-y-4">
        <UnitSelector
          id="to-unit-selector"
          units={category.units}
          value={toUnitId}
          onChange={setToUnitId}
          label="To Unit"
        />
        <div>
          <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Result</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-brand-500/10 rounded-xl px-4 py-4 border border-brand-500/20">
              <span
                id="conversion-result"
                className="text-2xl sm:text-3xl font-black text-white result-number block truncate"
              >
                {formattedResult || "0"}
              </span>
            </div>
            <button
              onClick={handleCopy}
              title="Copy result"
              className={`p-3 rounded-xl border transition-all duration-200 ${copied
                  ? "bg-green-500/20 border-green-500/40 text-green-400"
                  : "glass border-white/[0.1] hover:border-brand-500/30 text-white/40 hover:text-white"
                }`}
            >
              {copied ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
              )}
            </button>
          </div>
          {toUnit && (
            <p className="text-xs text-white/30 mt-2 pl-1">{toUnit.label}</p>
          )}
        </div>
      </div>

      {/* Formula card */}
      {formula && (
        <div className="flex items-center gap-3 px-4 py-3 glass rounded-xl border border-white/[0.06] text-sm">
          <div className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5Z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" />
            </svg>
          </div>
          <span className="text-white/60 font-mono text-xs">{formula}</span>
        </div>
      )}

      {/* Bulk quick reference */}
      {category.units.length > 0 && (
        <div>
          <p className="text-xs text-white/30 mb-2 uppercase tracking-wider font-medium">Quick Compare</p>
          <div className="grid grid-cols-2 gap-2">
            {category.units.slice(0, 6).map((unit) => {
              const val = formatNumber(convertUnit(numericInput, fromUnitId, unit.id, categoryId));
              return (
                <button
                  key={unit.id}
                  onClick={() => setToUnitId(unit.id)}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-all duration-200 ${unit.id === toUnitId
                      ? "bg-brand-500/15 border-brand-500/30 text-brand-300"
                      : "glass border-white/[0.06] text-white/50 hover:border-white/[0.12] hover:text-white/70"
                    }`}
                >
                  <span className="font-mono font-bold block">{val}</span>
                  <span className="text-white/30">{unit.symbol}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
