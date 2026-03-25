// src/hooks/useHistory.ts
"use client";
import { useState, useEffect, useCallback } from "react";
import { HistoryItem } from "@/types";
import { generateId } from "@/lib/utils";

const KEY = "unitmate_history";
const MAX = 20;

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch {}
  }, []);

  const addEntry = useCallback((entry: Omit<HistoryItem, "id" | "timestamp">) => {
    setHistory((prev) => {
      const newItem: HistoryItem = { ...entry, id: generateId(), timestamp: Date.now() };
      const updated = [newItem, ...prev].slice(0, MAX);
      try {
        localStorage.setItem(KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try { localStorage.removeItem(KEY); } catch {}
  }, []);

  return { history, addEntry, clearHistory };
}
