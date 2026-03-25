// src/components/converter/CurrencyConverter.tsx
"use client";
import { useState } from "react";
import { useCurrency } from "@/hooks/useCurrency";
import { CURRENCIES } from "@/lib/currencies";

function CurrencyDropdown({
  value,
  onChange,
  label,
  id,
}: {
  value: string;
  onChange: (c: string) => void;
  label: string;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const selected = CURRENCIES.find((c) => c.code === value);
  const filtered = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative" id={id}>
      <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">{label}</p>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3 glass rounded-xl border border-white/[0.08] hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-200 text-left"
      >
        <span className="text-2xl flex-shrink-0">{selected?.flag ?? "🌐"}</span>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-white">{selected?.code}</div>
          <div className="text-xs text-white/40 truncate">{selected?.name}</div>
        </div>
        <svg
          className={`flex-shrink-0 text-white/30 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-white/[0.1] shadow-2xl shadow-black/50 overflow-hidden">
          <div className="p-2 border-b border-white/[0.07]">
            <input
              type="text"
              placeholder="Search currency..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full bg-white/5 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none border border-white/[0.08] focus:border-brand-500/40"
            />
          </div>
          <div className="max-h-60 overflow-y-auto py-1">
            {filtered.map((c) => (
              <button
                key={c.code}
                onClick={() => { onChange(c.code); setOpen(false); setSearch(""); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/[0.06] transition-colors duration-150 text-left ${
                  c.code === value ? "bg-brand-500/10 text-brand-300" : "text-white/70"
                }`}
              >
                <span className="text-xl">{c.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm">{c.code}</div>
                  <div className="text-xs text-white/40 truncate">{c.name}</div>
                </div>
                <span className="text-xs text-white/30 font-mono">{c.symbol}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CurrencyConverter() {
  const {
    loading, error, lastUpdated,
    fromCurrency, setFromCurrency,
    toCurrency, setToCurrency,
    amount, setAmount,
    convertedAmount, handleSwap, refresh, rates,
  } = useCurrency();

  const fromMeta = CURRENCIES.find((c) => c.code === fromCurrency);
  const toMeta = CURRENCIES.find((c) => c.code === toCurrency);
  const rate = rates[toCurrency];

  const [swapping, setSwapping] = useState(false);

  const onSwap = () => {
    setSwapping(true);
    setTimeout(() => setSwapping(false), 400);
    handleSwap();
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Currency Converter</h2>
          <p className="text-xs text-white/40 mt-0.5">
            {loading ? "Fetching rates…" : lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString()}` : "Loading rates…"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {!loading && <div className="pulse-dot" />}
          {loading && (
            <svg className="animate-spin text-brand-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
          )}
          <button
            onClick={refresh}
            className="p-2 glass rounded-lg border border-white/[0.08] hover:border-brand-500/30 text-white/40 hover:text-white transition-all"
            title="Refresh rates"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>
            </svg>
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-400">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          {error}
        </div>
      )}

      {/* From Currency */}
      <div className="glass rounded-2xl p-5 border border-white/[0.08] space-y-4">
        <CurrencyDropdown
          id="from-currency-selector"
          value={fromCurrency}
          onChange={setFromCurrency}
          label="From Currency"
        />
        <div>
          <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Amount</p>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-mono text-sm">
              {fromMeta?.symbol}
            </span>
            <input
              id="currency-amount-input"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full converter-input rounded-xl pl-10 pr-4 py-4 text-2xl font-bold text-white placeholder-white/20 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Swap */}
      <div className="flex items-center justify-center">
        <button
          id="currency-swap-btn"
          onClick={onSwap}
          className={`group flex items-center gap-2 px-5 py-2.5 glass rounded-full border border-white/[0.1] hover:border-brand-500/40 hover:bg-brand-500/10 text-white/60 hover:text-white transition-all duration-200 font-medium text-sm ${
            swapping ? "scale-95" : "hover:scale-105"
          }`}
        >
          <svg
            className={`transition-transform duration-400 ${swapping ? "rotate-180" : ""}`}
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="17 1 21 5 17 9"/>
            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <polyline points="7 23 3 19 7 15"/>
            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
          Swap
        </button>
      </div>

      {/* Result */}
      <div className="glass rounded-2xl p-5 border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-green-500/5 space-y-4">
        <CurrencyDropdown
          id="to-currency-selector"
          value={toCurrency}
          onChange={setToCurrency}
          label="To Currency"
        />
        <div>
          <p className="text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Converted Amount</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-emerald-500/10 rounded-xl px-4 py-4 border border-emerald-500/20">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-emerald-400/60 font-mono">{toMeta?.symbol}</span>
                <span
                  id="currency-result"
                  className="text-2xl sm:text-3xl font-black text-white result-number"
                >
                  {loading ? "…" : convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-white/30 mt-2 pl-1">{toMeta?.name}</p>
        </div>
      </div>

      {/* Exchange rate info */}
      {rate && (
        <div className="grid grid-cols-2 gap-3">
          <div className="glass rounded-xl p-3 border border-white/[0.06] text-center">
            <p className="text-xs text-white/30 mb-1">Exchange Rate</p>
            <p className="text-sm font-bold text-white font-mono">
              1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
            </p>
          </div>
          <div className="glass rounded-xl p-3 border border-white/[0.06] text-center">
            <p className="text-xs text-white/30 mb-1">Inverse Rate</p>
            <p className="text-sm font-bold text-white font-mono">
              1 {toCurrency} = {(1 / rate).toFixed(4)} {fromCurrency}
            </p>
          </div>
        </div>
      )}

      {/* Popular pairs */}
      <div>
        <p className="text-xs text-white/30 mb-2 uppercase tracking-wider font-medium">Popular Pairs</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["USD", "EUR"], ["USD", "GBP"], ["USD", "JPY"], ["USD", "INR"],
          ].map(([from, to]) => {
            const r = rates[to];
            return (
              <button
                key={from + to}
                onClick={() => { setFromCurrency(from); setToCurrency(to); }}
                className="glass rounded-lg p-2.5 border border-white/[0.06] text-left hover:border-brand-500/20 transition-all duration-200 group"
              >
                <div className="flex items-center gap-1 text-xs text-white/50 mb-1">
                  <span>{CURRENCIES.find(c=>c.code===from)?.flag}</span>
                  <span className="font-bold">{from}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  <span>{CURRENCIES.find(c=>c.code===to)?.flag}</span>
                  <span className="font-bold">{to}</span>
                </div>
                <p className="text-xs text-white/30 font-mono">{r ? r.toFixed(4) : "—"}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
