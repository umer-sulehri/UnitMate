// src/lib/conversions/weight.ts
import { UnitDef } from "@/types";

export const weightUnits: UnitDef[] = [
  { id: "mg", label: "Milligram", symbol: "mg", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { id: "g", label: "Gram", symbol: "g", toBase: (v) => v, fromBase: (v) => v },
  { id: "kg", label: "Kilogram", symbol: "kg", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { id: "t", label: "Metric Ton", symbol: "t", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { id: "oz", label: "Ounce", symbol: "oz", toBase: (v) => v * 28.3495, fromBase: (v) => v / 28.3495 },
  { id: "lb", label: "Pound", symbol: "lb", toBase: (v) => v * 453.592, fromBase: (v) => v / 453.592 },
  { id: "st", label: "Stone", symbol: "st", toBase: (v) => v * 6350.29, fromBase: (v) => v / 6350.29 },
  { id: "μg", label: "Microgram", symbol: "μg", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { id: "ton", label: "Short Ton", symbol: "ton", toBase: (v) => v * 907185, fromBase: (v) => v / 907185 },
  { id: "lton", label: "Long Ton", symbol: "lton", toBase: (v) => v * 1016047, fromBase: (v) => v / 1016047 },
];
