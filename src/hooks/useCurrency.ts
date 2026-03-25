// src/hooks/useCurrency.ts
"use client";
import { useState, useEffect, useCallback } from "react";

interface RateData {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

const CACHE_TTL = 3600 * 1000; // 1 hour
const CACHE_KEY = "unitmate_currency_cache";

export function useCurrency() {
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [amount, setAmount] = useState("1");

  const fetchRates = useCallback(async (base: string = "USD", force = false) => {
    // Check cache
    if (!force) {
      try {
        const cached = localStorage.getItem(CACHE_KEY + "_" + base);
        if (cached) {
          const data: RateData = JSON.parse(cached);
          if (Date.now() - data.timestamp < CACHE_TTL) {
            setRates(data.rates);
            setLastUpdated(new Date(data.timestamp));
            return;
          }
        }
      } catch {}
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
      if (!res.ok) throw new Error("Failed to fetch rates");
      const data = await res.json();
      const rateData: RateData = {
        base,
        rates: data.rates,
        timestamp: Date.now(),
      };
      setRates(data.rates);
      setLastUpdated(new Date());
      localStorage.setItem(CACHE_KEY + "_" + base, JSON.stringify(rateData));
    } catch (err) {
      setError("Could not fetch live rates. Showing cached or static data.");
      // Fallback static rates (USD base approximate)
      setRates({
        USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, CNY: 7.24, INR: 83.1,
        CAD: 1.36, AUD: 1.53, CHF: 0.89, HKD: 7.83, SGD: 1.35, KRW: 1325,
        MXN: 17.2, BRL: 4.97, SAR: 3.75, AED: 3.67, PKR: 278.5,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates(fromCurrency);
  }, [fromCurrency, fetchRates]);

  const convertedAmount = (() => {
    const num = parseFloat(amount) || 0;
    const rate = rates[toCurrency];
    if (!rate) return 0;
    return num * rate;
  })();

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(convertedAmount.toFixed(4));
  };

  return {
    rates,
    loading,
    error,
    lastUpdated,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    amount,
    setAmount,
    convertedAmount,
    handleSwap,
    refresh: () => fetchRates(fromCurrency, true),
  };
}
