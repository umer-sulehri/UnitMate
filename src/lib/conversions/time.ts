// src/lib/conversions/time.ts
import { UnitDef } from "@/types";

export const timeUnits: UnitDef[] = [
  { id: "ms", label: "Millisecond", symbol: "ms", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { id: "s", label: "Second", symbol: "s", toBase: (v) => v, fromBase: (v) => v },
  { id: "min", label: "Minute", symbol: "min", toBase: (v) => v * 60, fromBase: (v) => v / 60 },
  { id: "h", label: "Hour", symbol: "h", toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
  { id: "d", label: "Day", symbol: "d", toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
  { id: "wk", label: "Week", symbol: "wk", toBase: (v) => v * 604800, fromBase: (v) => v / 604800 },
  { id: "mo", label: "Month (avg)", symbol: "mo", toBase: (v) => v * 2628000, fromBase: (v) => v / 2628000 },
  { id: "yr", label: "Year", symbol: "yr", toBase: (v) => v * 31536000, fromBase: (v) => v / 31536000 },
  { id: "dec", label: "Decade", symbol: "dec", toBase: (v) => v * 315360000, fromBase: (v) => v / 315360000 },
  { id: "cent", label: "Century", symbol: "cent", toBase: (v) => v * 3153600000, fromBase: (v) => v / 3153600000 },
  { id: "μs", label: "Microsecond", symbol: "μs", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { id: "ns", label: "Nanosecond", symbol: "ns", toBase: (v) => v / 1e9, fromBase: (v) => v * 1e9 },
];
