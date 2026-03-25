// src/lib/conversions/area.ts
import { UnitDef } from "@/types";

export const areaUnits: UnitDef[] = [
  { id: "mm2", label: "Square Millimeter", symbol: "mm²", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { id: "cm2", label: "Square Centimeter", symbol: "cm²", toBase: (v) => v / 1e4, fromBase: (v) => v * 1e4 },
  { id: "m2", label: "Square Meter", symbol: "m²", toBase: (v) => v, fromBase: (v) => v },
  { id: "km2", label: "Square Kilometer", symbol: "km²", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { id: "in2", label: "Square Inch", symbol: "in²", toBase: (v) => v * 0.00064516, fromBase: (v) => v / 0.00064516 },
  { id: "ft2", label: "Square Foot", symbol: "ft²", toBase: (v) => v * 0.092903, fromBase: (v) => v / 0.092903 },
  { id: "yd2", label: "Square Yard", symbol: "yd²", toBase: (v) => v * 0.836127, fromBase: (v) => v / 0.836127 },
  { id: "acre", label: "Acre", symbol: "ac", toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
  { id: "ha", label: "Hectare", symbol: "ha", toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
  { id: "mi2", label: "Square Mile", symbol: "mi²", toBase: (v) => v * 2589988, fromBase: (v) => v / 2589988 },
];
